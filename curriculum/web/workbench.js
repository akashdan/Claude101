/* Cairn practice workbench — offline validators for real artifacts (ES5).
 * Each workbench registers on window.CAIRN_LABS with kind: "workbench".
 * Validators return { errors: [], warnings: [], passes: [] } of plain strings.
 * They check structure against documented rules; always confirm details in the official docs. */
(function () {
  "use strict";
  var LABS = window.CAIRN_LABS = window.CAIRN_LABS || [];

  function isObj(x) { return x !== null && typeof x === "object" && !Array.isArray(x); }
  function isInt(x) { return typeof x === "number" && Math.floor(x) === x; }
  function R() { return { errors: [], warnings: [], passes: [] }; }

  function parseJSON(text) {
    try { return { value: JSON.parse(text) }; }
    catch (e) {
      var m = /position (\d+)/.exec(e.message), where = "";
      if (m) { var pos = +m[1], before = text.slice(0, pos), line = before.split("\n").length, col = pos - before.lastIndexOf("\n"); where = " (line " + line + ", column " + col + ")"; }
      return { error: "Not valid JSON" + where + ": " + e.message.replace(/^JSON\.parse: /, "") };
    }
  }

  /* Tiny YAML-frontmatter reader: supports "key: value" lines (enough for SKILL.md / agent files). */
  function frontmatter(text) {
    var t = text.replace(/\r\n/g, "\n");
    if (t.indexOf("---\n") !== 0) return { error: "The file must start with a frontmatter block: a line containing only ---" };
    var end = t.indexOf("\n---", 4);
    if (end < 0) return { error: "The frontmatter block is not closed with a second --- line" };
    var head = t.slice(4, end), body = t.slice(end + 4).replace(/^\n/, ""), data = {}, bad = [];
    head.split("\n").forEach(function (ln, i) {
      if (!ln.trim() || /^\s*#/.test(ln)) return;
      var m = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(ln);
      if (!m) { if (/^\s+/.test(ln)) return; bad.push("Frontmatter line " + (i + 2) + " isn't \"key: value\": " + ln.trim()); return; }
      data[m[1]] = m[2].replace(/^["']|["']$/g, "").trim();
    });
    return { data: data, body: body, bad: bad };
  }

  /* ---------------- 1. Messages API request ---------------- */
  var BLOCKS = ["text", "image", "document", "tool_use", "tool_result", "thinking", "redacted_thinking", "search_result", "server_tool_use", "web_search_tool_result"];
  var TOP = ["model", "max_tokens", "messages", "system", "temperature", "top_p", "top_k", "stop_sequences", "stream", "tools", "tool_choice", "thinking", "metadata", "output_config", "container", "context_management", "service_tier"];
  function checkCache(cc, where, r) {
    if (cc === undefined) return;
    if (!isObj(cc) || cc.type !== "ephemeral") r.errors.push(where + ": cache_control must be {\"type\": \"ephemeral\"} (optionally with a ttl)");
    else r.passes.push(where + " marks a cache breakpoint");
  }
  function validateMessages(text) {
    var r = R(), p = parseJSON(text); if (p.error) { r.errors.push(p.error); return r; }
    var b = p.value; if (!isObj(b)) { r.errors.push("The request body must be a JSON object"); return r; }
    Object.keys(b).forEach(function (k) { if (TOP.indexOf(k) < 0) r.warnings.push("Unknown top-level field \"" + k + "\" — check spelling against the API reference"); });
    if (typeof b.model !== "string" || !b.model) r.errors.push("\"model\" is required and must be a model ID string"); else r.passes.push("model is set");
    if (!isInt(b.max_tokens) || b.max_tokens < 1) r.errors.push("\"max_tokens\" is required and must be a positive integer"); else r.passes.push("max_tokens is a positive integer");
    if (b.temperature !== undefined && (typeof b.temperature !== "number" || b.temperature < 0 || b.temperature > 1)) r.errors.push("\"temperature\" must be a number from 0 to 1");
    if (b.temperature !== undefined && b.top_p !== undefined) r.warnings.push("Both temperature and top_p are set — adjust one sampling parameter, not both");
    if (b.system !== undefined) {
      if (typeof b.system === "string") r.passes.push("system prompt is a string");
      else if (Array.isArray(b.system)) b.system.forEach(function (s, i) { if (!isObj(s) || s.type !== "text" || typeof s.text !== "string") r.errors.push("system[" + i + "] must be a text block {type: \"text\", text: ...}"); checkCache(s && s.cache_control, "system[" + i + "]", r); });
      else r.errors.push("\"system\" must be a string or an array of text blocks — not a message with role \"system\"");
    }
    var toolNames = [];
    if (b.tools !== undefined) {
      if (!Array.isArray(b.tools)) r.errors.push("\"tools\" must be an array");
      else b.tools.forEach(function (t, i) {
        if (!isObj(t)) { r.errors.push("tools[" + i + "] must be an object"); return; }
        if (t.type && !t.input_schema) { r.passes.push("tools[" + i + "] is a built-in/server tool (" + t.type + ")"); toolNames.push(t.name); return; }
        if (typeof t.name !== "string") r.errors.push("tools[" + i + "] needs a name"); else toolNames.push(t.name);
        if (!t.description) r.warnings.push("tools[" + i + "] has no description — Claude chooses tools from their descriptions");
        if (!isObj(t.input_schema) || t.input_schema.type !== "object") r.errors.push("tools[" + i + "].input_schema must be a JSON Schema with type \"object\"");
        checkCache(t.cache_control, "tools[" + i + "]", r);
      });
    }
    if (b.tool_choice !== undefined) {
      var tc = b.tool_choice;
      if (!isObj(tc) || ["auto", "any", "tool", "none"].indexOf(tc.type) < 0) r.errors.push("tool_choice.type must be auto, any, tool or none");
      else {
        if (tc.type === "tool" && toolNames.indexOf(tc.name) < 0) r.errors.push("tool_choice names \"" + tc.name + "\", which isn't in tools");
        if (tc.type === "any" || tc.type === "tool") r.warnings.push("Forced tool_choice returns a 400 on the newest models — on those, use auto with strict tools and ask for the tool in the prompt");
        if (!b.tools) r.errors.push("tool_choice is set but no tools are provided");
      }
    }
    if (b.thinking !== undefined) {
      var th = b.thinking;
      if (!isObj(th) || ["enabled", "adaptive", "disabled"].indexOf(th.type) < 0) r.errors.push("thinking.type should be adaptive, enabled or disabled");
      else if (th.type === "enabled" && (!isInt(th.budget_tokens) || th.budget_tokens >= (b.max_tokens || 0))) r.errors.push("With thinking type \"enabled\", budget_tokens must be an integer smaller than max_tokens");
      else r.passes.push("thinking is configured (" + th.type + ")");
    }
    if (!Array.isArray(b.messages) || !b.messages.length) { r.errors.push("\"messages\" is required and must be a non-empty array"); return r; }
    var toolUses = {};
    b.messages.forEach(function (m, i) {
      var at = "messages[" + i + "]";
      if (!isObj(m)) { r.errors.push(at + " must be an object"); return; }
      if (m.role === "system") r.errors.push(at + " uses role \"system\" — put system instructions in the top-level \"system\" field");
      else if (m.role !== "user" && m.role !== "assistant") r.errors.push(at + ".role must be \"user\" or \"assistant\"");
      if (i === 0 && m.role === "assistant") r.warnings.push("The first message is from the assistant — conversations normally start with a user turn (a final assistant turn is used for prefill)");
      if (i > 0 && b.messages[i - 1].role === m.role) r.warnings.push(at + " has the same role as the previous message — consecutive same-role turns get merged; alternate user and assistant");
      if (typeof m.content === "string") { if (!m.content.trim()) r.errors.push(at + ".content is empty"); return; }
      if (!Array.isArray(m.content)) { r.errors.push(at + ".content must be a string or an array of content blocks"); return; }
      var results = 0;
      m.content.forEach(function (c, j) {
        var w = at + ".content[" + j + "]";
        if (!isObj(c) || BLOCKS.indexOf(c.type) < 0) { r.errors.push(w + " has unknown block type \"" + (c && c.type) + "\""); return; }
        checkCache(c.cache_control, w, r);
        if (c.type === "text" && typeof c.text !== "string") r.errors.push(w + " is a text block without a text string");
        if (c.type === "tool_use") { if (m.role !== "assistant") r.errors.push(w + ": tool_use blocks belong in assistant messages"); if (!c.id) r.errors.push(w + ": tool_use needs an id"); else toolUses[c.id] = i; }
        if (c.type === "tool_result") {
          results++;
          if (m.role !== "user") r.errors.push(w + ": tool_result blocks belong in a user message");
          if (!c.tool_use_id) r.errors.push(w + ": tool_result needs tool_use_id");
          else if (toolUses[c.tool_use_id] === undefined) r.errors.push(w + ": tool_use_id \"" + c.tool_use_id + "\" doesn't match any earlier tool_use block");
          else if (toolUses[c.tool_use_id] !== i - 1) r.warnings.push(w + ": tool_result should answer the tool_use in the immediately preceding assistant message");
          else r.passes.push(w + " correctly answers " + c.tool_use_id);
        }
      });
      if (results && m.content[0].type !== "tool_result") r.warnings.push(at + ": put tool_result blocks first in the user message, before any text");
    });
    var last = b.messages[b.messages.length - 1];
    if (isObj(last) && last.role === "assistant" && Array.isArray(last.content) && last.content.some(function (c) { return c && c.type === "tool_use"; })) r.errors.push("The conversation ends with a tool_use that has no tool_result — send the result in a user message");
    if (!r.errors.length) r.passes.push("Request structure looks valid");
    return r;
  }

  /* ---------------- 2. Strict tool definition ---------------- */
  var BANNED = ["minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum", "minLength", "maxLength", "multipleOf", "minItems", "maxItems"];
  function walkSchema(s, path, strict, r, counts) {
    if (!isObj(s)) return;
    BANNED.forEach(function (k) { if (s[k] !== undefined) { if (strict) r.errors.push(path + " uses \"" + k + "\" — numeric/length bounds aren't supported with strict tools; check them in code and describe them"); else r.warnings.push(path + " uses \"" + k + "\" — fine without strict, but it won't be enforced"); } });
    if (Array.isArray(s.type) || s.anyOf) counts.union++;
    if (s.type === "object" || s.properties) {
      if (strict && s.additionalProperties !== false) r.errors.push(path + " is an object without \"additionalProperties\": false (required on every object for strict tools)");
      var props = s.properties || {}, req = s.required || [];
      req.forEach(function (k) { if (!props[k]) r.errors.push(path + ".required lists \"" + k + "\", which isn't a property"); });
      Object.keys(props).forEach(function (k) {
        if (req.indexOf(k) < 0) counts.optional++;
        if (!props[k].description && path === "input_schema") r.warnings.push("Property \"" + k + "\" has no description — say what it means, its format and units");
        walkSchema(props[k], path + ".properties." + k, strict, r, counts);
      });
    }
    if (s.items) walkSchema(s.items, path + ".items", strict, r, counts);
    (s.anyOf || []).forEach(function (x, i) { walkSchema(x, path + ".anyOf[" + i + "]", strict, r, counts); });
  }
  function validateTool(text) {
    var r = R(), p = parseJSON(text); if (p.error) { r.errors.push(p.error); return r; }
    var tools = Array.isArray(p.value) ? p.value : [p.value], counts = { optional: 0, union: 0 }, strictCount = 0;
    tools.forEach(function (t, i) {
      var at = tools.length > 1 ? "tools[" + i + "] " : "";
      if (!isObj(t)) { r.errors.push(at + "must be an object"); return; }
      if (typeof t.name !== "string" || !/^[a-zA-Z0-9_-]{1,64}$/.test(t.name)) r.errors.push(at + "name must be 1–64 characters: letters, digits, _ or -");
      else r.passes.push(at + "name \"" + t.name + "\" is valid");
      if (!t.description || t.description.length < 30) r.warnings.push(at + "description is missing or very short — explain what it does, when to use it and what it returns");
      else r.passes.push(at + "has a substantive description");
      if (!isObj(t.input_schema) || t.input_schema.type !== "object") { r.errors.push(at + "input_schema must be an object schema (type \"object\")"); return; }
      if (t.input_schema.strict !== undefined) r.errors.push(at + "\"strict\" belongs at the top level of the tool, beside name and input_schema — not inside the schema");
      if (t.strict === true) strictCount++;
      walkSchema(t.input_schema, at + "input_schema", t.strict === true, r, counts);
    });
    if (strictCount) {
      r.passes.push(strictCount + " strict tool(s) — inputs will be constrained to the schema");
      if (strictCount > 20) r.errors.push("More than 20 strict tools in one request");
      if (counts.optional > 24) r.warnings.push(counts.optional + " optional parameters across strict tools — requests have a combined limit (24 at the time of writing); make fields required + nullable");
      if (counts.union > 16) r.warnings.push(counts.union + " nullable/union parameters — strict requests limit these (16 at the time of writing)");
    } else r.warnings.push("No tool sets \"strict\": true — inputs usually follow the schema, but nothing enforces it");
    if (!r.errors.length) r.passes.push("Tool definition is valid");
    return r;
  }

  /* ---------------- 3. SKILL.md ---------------- */
  function validateSkill(text) {
    var r = R(), f = frontmatter(text); if (f.error) { r.errors.push(f.error); return r; }
    f.bad.forEach(function (b) { r.errors.push(b); });
    var d = f.data;
    if (!d.name) r.errors.push("Frontmatter needs a name");
    else if (!/^[a-z0-9-]{1,64}$/.test(d.name)) r.errors.push("name should be lowercase letters, digits and hyphens (max 64), e.g. pdf-report");
    else r.passes.push("name \"" + d.name + "\" is valid — keep the skill's directory name the same");
    if (!d.description) r.errors.push("Frontmatter needs a description — it's how Claude decides when to use the skill");
    else {
      if (d.description.length > 1024) r.errors.push("description is longer than 1024 characters");
      if (d.description.length < 40) r.warnings.push("description is very short — say what the skill does AND when to use it");
      if (!/\b(use when|use for|when the user|when asked|use this|use it)\b/i.test(d.description)) r.warnings.push("description doesn't say when to use the skill — add trigger phrases users would actually say");
      else r.passes.push("description says when to use the skill");
    }
    Object.keys(d).forEach(function (k) { if (["name", "description", "allowed-tools", "license", "metadata", "version"].indexOf(k) < 0) r.warnings.push("Unrecognized frontmatter key \"" + k + "\""); });
    if (d["allowed-tools"]) r.passes.push("allowed-tools pre-approves: " + d["allowed-tools"]);
    var lines = f.body.split("\n").length;
    if (!f.body.trim()) r.errors.push("The body is empty — add the instructions Claude should follow");
    else if (lines > 500) r.warnings.push("Body is " + lines + " lines — move detail into reference files and link to them (progressive disclosure)");
    else r.passes.push("Body has instructions (" + lines + " lines)");
    if (/\\/.test(f.body) && /\.(py|sh|md)/.test(f.body)) r.warnings.push("Backslashes in paths — use forward slashes everywhere, even on Windows");
    if (!r.errors.length) r.passes.push("SKILL.md structure is valid — save it as <skill-name>/SKILL.md");
    return r;
  }

  /* ---------------- 4. Hooks settings ---------------- */
  var EVENTS = ["PreToolUse", "PostToolUse", "UserPromptSubmit", "Stop", "SubagentStop", "SessionStart", "SessionEnd", "PreCompact", "Notification"];
  function validateHooks(text) {
    var r = R(), p = parseJSON(text); if (p.error) { r.errors.push(p.error); return r; }
    var s = p.value; if (!isObj(s) || !isObj(s.hooks)) { r.errors.push("Expected a settings object with a \"hooks\" object, e.g. {\"hooks\": {\"PostToolUse\": [...]}}"); return r; }
    Object.keys(s.hooks).forEach(function (ev) {
      if (EVENTS.indexOf(ev) < 0) { r.errors.push("Unknown hook event \"" + ev + "\" (known: " + EVENTS.join(", ") + ")"); return; }
      var arr = s.hooks[ev]; if (!Array.isArray(arr)) { r.errors.push(ev + " must be an array of matcher groups"); return; }
      arr.forEach(function (g, i) {
        var at = ev + "[" + i + "]";
        if (!isObj(g)) { r.errors.push(at + " must be an object"); return; }
        var toolEvent = ev === "PreToolUse" || ev === "PostToolUse";
        if (toolEvent && !g.matcher) r.warnings.push(at + " has no matcher — it will run for every tool; use e.g. \"Edit|Write\" or \"Bash\"");
        if (toolEvent && g.matcher) { try { new RegExp(g.matcher); r.passes.push(at + " matches tools: " + g.matcher); } catch (e) { r.errors.push(at + ".matcher isn't a valid pattern"); } }
        if (!Array.isArray(g.hooks) || !g.hooks.length) { r.errors.push(at + " needs a non-empty \"hooks\" array of {type: \"command\", command: ...}"); return; }
        g.hooks.forEach(function (h, j) {
          var w = at + ".hooks[" + j + "]";
          if (!isObj(h) || h.type !== "command") r.errors.push(w + " must have type \"command\"");
          else if (typeof h.command !== "string" || !h.command.trim()) r.errors.push(w + " needs a command string");
          else {
            r.passes.push(w + " runs: " + h.command);
            if (/rm\s+-rf\s+\/(\s|$)|curl[^|]*\|\s*(sh|bash)/.test(h.command)) r.warnings.push(w + " runs a dangerous command — hooks execute with your user's permissions");
            if (h.timeout !== undefined && !(typeof h.timeout === "number" && h.timeout > 0)) r.errors.push(w + ".timeout must be a positive number of seconds");
          }
        });
        if (ev === "Stop" && g.hooks.some(function (h) { return /test/.test(h.command || ""); })) r.passes.push("Stop hook runs tests — exit code 2 (or a block decision) keeps Claude working until they pass");
      });
    });
    if (!r.errors.length) r.passes.push("Hooks configuration is valid");
    return r;
  }

  /* ---------------- 5. MCP JSON-RPC ---------------- */
  var METHODS = ["initialize", "notifications/initialized", "ping", "tools/list", "tools/call", "resources/list", "resources/read", "resources/templates/list", "resources/subscribe", "prompts/list", "prompts/get", "sampling/createMessage", "roots/list", "elicitation/create", "logging/setLevel", "completion/complete", "notifications/progress", "notifications/message", "notifications/cancelled", "notifications/tools/list_changed", "notifications/resources/list_changed", "notifications/resources/updated", "notifications/prompts/list_changed", "notifications/roots/list_changed"];
  function validateMcp(text) {
    var r = R(), p = parseJSON(text); if (p.error) { r.errors.push(p.error); return r; }
    var msgs = Array.isArray(p.value) ? p.value : [p.value];
    msgs.forEach(function (m, i) {
      var at = msgs.length > 1 ? "message " + (i + 1) + ": " : "";
      if (!isObj(m)) { r.errors.push(at + "must be a JSON object"); return; }
      if (m.jsonrpc !== "2.0") r.errors.push(at + "\"jsonrpc\" must be exactly \"2.0\"");
      var hasId = m.id !== undefined, kind;
      if (hasId && !(typeof m.id === "string" || isInt(m.id))) r.errors.push(at + "id must be a string or integer");
      if (m.method) {
        kind = hasId ? "request" : "notification";
        if (METHODS.indexOf(m.method) < 0) r.warnings.push(at + "unrecognized method \"" + m.method + "\"");
        if (/^notifications\//.test(m.method) && hasId) r.errors.push(at + "notifications must not have an id — they never get a response");
        if (!/^notifications\//.test(m.method) && !hasId) r.errors.push(at + m.method + " is a request, so it needs an id");
        var pr = m.params || {};
        if (m.method === "initialize" && (!pr.protocolVersion || !isObj(pr.capabilities) || !isObj(pr.clientInfo))) r.errors.push(at + "initialize params need protocolVersion, capabilities and clientInfo");
        if (m.method === "tools/call") { if (typeof pr.name !== "string") r.errors.push(at + "tools/call needs params.name"); if (pr.arguments !== undefined && !isObj(pr.arguments)) r.errors.push(at + "tools/call params.arguments must be an object"); }
        if (m.method === "resources/read" && typeof pr.uri !== "string") r.errors.push(at + "resources/read needs params.uri");
        if (m.method === "notifications/progress" && (pr.progressToken === undefined || typeof pr.progress !== "number")) r.errors.push(at + "progress notifications need params.progressToken and a numeric params.progress");
      } else if (hasId) {
        kind = "response";
        if (m.result !== undefined && m.error !== undefined) r.errors.push(at + "a response has either result or error, never both");
        if (m.result === undefined && m.error === undefined) r.errors.push(at + "a response needs result or error");
        if (m.error !== undefined && (!isObj(m.error) || !isInt(m.error.code) || typeof m.error.message !== "string")) r.errors.push(at + "error must be {code: integer, message: string}");
        if (isObj(m.result) && Array.isArray(m.result.content)) r.passes.push(at + "tool result content" + (m.result.isError ? " reports an error (isError: true)" : ""));
      } else { r.errors.push(at + "has neither method nor id — not a valid JSON-RPC message"); return; }
      r.passes.push(at + "recognized as a " + kind + (m.method ? " (" + m.method + ")" : ""));
    });
    if (!r.errors.length) r.passes.push("Message(s) are valid JSON-RPC for MCP");
    return r;
  }

  /* ---------------- 6. Subagent definition ---------------- */
  var CC_TOOLS = ["Read", "Write", "Edit", "MultiEdit", "Bash", "Grep", "Glob", "WebSearch", "WebFetch", "NotebookEdit", "TodoWrite", "Task"];
  function validateSubagent(text) {
    var r = R(), f = frontmatter(text); if (f.error) { r.errors.push(f.error); return r; }
    f.bad.forEach(function (b) { r.errors.push(b); });
    var d = f.data;
    if (!d.name || !/^[a-z0-9-]+$/.test(d.name)) r.errors.push("name is required: lowercase letters, digits and hyphens"); else r.passes.push("name \"" + d.name + "\" is valid");
    if (!d.description) r.errors.push("description is required — it decides when the main agent delegates, and shapes the brief it writes");
    else if (d.description.length < 50) r.warnings.push("description is short — say what it does, when to use it, and what to pass it (e.g. which files)");
    else r.passes.push("description is specific enough to guide delegation");
    if (d.tools) {
      var list = d.tools.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
      list.forEach(function (t) { if (CC_TOOLS.indexOf(t) < 0 && !/^mcp__/.test(t)) r.warnings.push("Unrecognized tool \"" + t + "\""); });
      var writes = list.filter(function (t) { return ["Write", "Edit", "MultiEdit"].indexOf(t) >= 0; });
      if (writes.length && /review|audit|research|analy/i.test(d.name + " " + d.description)) r.warnings.push("A review/research subagent has " + writes.join(", ") + " — give it read-only tools (Read, Grep, Glob, plus Bash only if it must run git diff)");
      else r.passes.push("tools limited to: " + list.join(", "));
    } else r.warnings.push("No tools listed — the subagent inherits every tool; limit it to what the job needs");
    if (d.model && ["sonnet", "opus", "haiku", "inherit"].indexOf(d.model) < 0 && !/^claude-/.test(d.model)) r.warnings.push("model should be an alias (sonnet, opus, haiku, inherit) or a full model ID");
    if (!f.body.trim()) r.errors.push("The body (the subagent's system prompt) is empty");
    else {
      if (!/format|##\s|summary|return/i.test(f.body)) r.warnings.push("No output format — define sections it must fill in, so it knows when it's done");
      else r.passes.push("Body defines an output format");
      if (!/obstacle|workaround|blocker|issue/i.test(f.body)) r.warnings.push("Consider an \"Obstacles encountered\" section so workarounds get reported back");
    }
    if (!r.errors.length) r.passes.push("Subagent definition is valid — save it in .claude/agents/" + (d.name || "name") + ".md");
    return r;
  }

  /* ---------------- shared workbench UI ---------------- */
  function workbench(def) {
    return {
      id: def.id, kind: "workbench", title: def.title, icon: def.icon, mins: def.mins || 6, summary: def.summary, courses: def.courses,
      render: function (el, api) {
        var esc = api.esc, ch = -1, fixed = {};
        function draw(text, result) {
          el.innerHTML = '<div class="lab-brief">' + def.brief + '</div>' +
            '<div class="seg" id="ch" style="flex-wrap:wrap"><button data-c="-1" class="' + (ch < 0 ? "on" : "") + '">Valid example</button>' +
            def.challenges.map(function (c, i) { return '<button data-c="' + i + '" class="' + (ch === i ? "on" : "") + '">Fix #' + (i + 1) + (fixed[i] ? " ✓" : "") + "</button>"; }).join("") + "</div>" +
            (ch >= 0 ? '<div class="lab-q">' + esc(def.challenges[ch].task) + "</div>" : "") +
            '<textarea class="code-editor" id="ed" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Editor">' + esc(text) + "</textarea>" +
            '<div class="btnrow" style="margin-top:10px"><button class="btn" id="run">Check</button><button class="btn ghost small" id="fmt">' + (def.json ? "Format" : "Reset") + "</button></div>" +
            '<div id="out">' + (result ? renderResult(result) : "") + "</div>";
          el.querySelectorAll("#ch button").forEach(function (b) { b.onclick = function () { ch = +b.getAttribute("data-c"); draw(ch < 0 ? def.example : def.challenges[ch].text); }; });
          var ed = el.querySelector("#ed");
          ed.addEventListener("keydown", function (e) { if (e.key === "Tab") { e.preventDefault(); var s = ed.selectionStart; ed.value = ed.value.slice(0, s) + "  " + ed.value.slice(ed.selectionEnd); ed.selectionStart = ed.selectionEnd = s + 2; } });
          el.querySelector("#run").onclick = function () {
            var res = def.validate(ed.value);
            if (window.CairnHaptic) window.CairnHaptic(res.errors.length ? "reject" : "confirm");
            if (ch >= 0 && !res.errors.length) { var c = def.challenges[ch]; if (!c.mustPass || c.mustPass(ed.value)) { fixed[ch] = true; api.toast("Challenge fixed"); } }
            if (Object.keys(fixed).length >= Math.min(2, def.challenges.length)) api.complete();
            draw(ed.value, res);
          };
          el.querySelector("#fmt").onclick = function () {
            if (def.json) { var p = parseJSON(ed.value); if (!p.error) ed.value = JSON.stringify(p.value, null, 2); else api.toast("Fix the JSON syntax first"); }
            else draw(ch < 0 ? def.example : def.challenges[ch].text);
          };
        }
        function renderResult(r) {
          var head = r.errors.length ? '<b style="color:var(--bad)">' + r.errors.length + " error" + (r.errors.length > 1 ? "s" : "") + "</b>" : '<b style="color:var(--good)">No errors</b>';
          return '<div class="lab-panel wb-out"><div class="row" style="margin-bottom:6px"><div class="grow">' + head + (r.warnings.length ? ' · <span style="color:var(--accent2)">' + r.warnings.length + " warning" + (r.warnings.length > 1 ? "s" : "") + "</span>" : "") + "</div></div>" +
            r.errors.map(function (x) { return '<div class="wb e">✕ ' + esc(x) + "</div>"; }).join("") +
            r.warnings.map(function (x) { return '<div class="wb w">! ' + esc(x) + "</div>"; }).join("") +
            r.passes.map(function (x) { return '<div class="wb p">✓ ' + esc(x) + "</div>"; }).join("") + "</div>";
        }
        draw(def.example);
      }
    };
  }

  LABS.push(workbench({
    id: "wb-messages", title: "Workbench: Messages API Request", icon: "📨", json: true,
    summary: "Write or repair a Messages API request body. The checker validates required fields, roles, content blocks, tool_use/tool_result pairing, tool_choice, thinking and cache_control.",
    courses: ["claude-api", "tool-use", "ccdv-apps", "ccdv-agents"],
    brief: "Edit the JSON request body and press <b>Check</b>. Fix two broken requests to complete the workbench.",
    validate: validateMessages,
    example: JSON.stringify({ model: "claude-sonnet-5-5", max_tokens: 1024, system: [{ type: "text", text: "You are a concise support agent for Northwind Bikes.", cache_control: { type: "ephemeral" } }], tools: [{ name: "get_order", description: "Look up an order's shipping status by order ID (format ORD-123456). Returns status and ETA.", input_schema: { type: "object", properties: { order_id: { type: "string", description: "Order ID, e.g. ORD-482131" } }, required: ["order_id"] } }], messages: [{ role: "user", content: "Where is ORD-482131?" }, { role: "assistant", content: [{ type: "tool_use", id: "toolu_01", name: "get_order", input: { order_id: "ORD-482131" } }] }, { role: "user", content: [{ type: "tool_result", tool_use_id: "toolu_01", content: "{\"status\":\"shipped\",\"eta\":\"Thursday\"}" }] }] }, null, 2),
    challenges: [
      { task: "This request is rejected. Find and fix the problems (hint: there are two).", text: JSON.stringify({ model: "claude-haiku-5-5", messages: [{ role: "system", content: "You classify support tickets." }, { role: "user", content: "My bike chain snapped after two days." }] }, null, 2) },
      { task: "The agent loop sends this after running a tool, and the API complains. Repair the tool result.", text: JSON.stringify({ model: "claude-sonnet-5-5", max_tokens: 800, tools: [{ name: "get_weather", description: "Current weather for a city. Returns temperature in °C and conditions.", input_schema: { type: "object", properties: { city: { type: "string" } }, required: ["city"] } }], messages: [{ role: "user", content: "Should I cycle to work in Pune today?" }, { role: "assistant", content: [{ type: "tool_use", id: "toolu_9a", name: "get_weather", input: { city: "Pune" } }] }, { role: "assistant", content: [{ type: "tool_result", tool_use_id: "toolu_9b", content: "31°C, clear" }] }] }, null, 2) },
      { task: "Three settings here are invalid or risky. Clean them up.", text: JSON.stringify({ model: "claude-sonnet-5-5", max_tokens: 400, temperature: 1.4, top_p: 0.9, system: [{ type: "text", text: "Long policy document…", cache_control: { type: "persistent" } }], messages: [{ role: "user", content: "Summarize the refund policy." }] }, null, 2) }
    ]
  }));

  LABS.push(workbench({
    id: "wb-tool", title: "Workbench: Strict Tool Definition", icon: "🔧", json: true,
    summary: "Design a tool definition and make it strict-ready: valid name, useful description, additionalProperties false on every object, no unsupported bounds, and sensible required/nullable fields.",
    courses: ["tool-use", "ccdv-tools", "ccar-prompt", "ccdv-prompt"],
    brief: "Edit the tool JSON (one tool or an array) and press <b>Check</b>. Fix two broken definitions to complete the workbench.",
    validate: validateTool,
    example: JSON.stringify({ name: "book_meeting_room", description: "Book a meeting room for a time slot. Use when the user asks to reserve a room. Returns a booking ID, or an error if the room is taken.", strict: true, input_schema: { type: "object", properties: { room_id: { type: "string", description: "Room code like B2-14" }, start: { type: "string", description: "ISO 8601 start time" }, attendees: { type: "integer", description: "Number of people, 1–40 (checked in code)" }, project_code: { type: ["string", "null"], description: "Cost-centre code, or null if not given" } }, required: ["room_id", "start", "attendees", "project_code"], additionalProperties: false } }, null, 2),
    challenges: [
      { task: "Make this tool strict-ready. The backend keeps rejecting calls.", text: JSON.stringify({ name: "create invoice!", description: "Invoice", input_schema: { type: "object", strict: true, properties: { customer_id: { type: "string" }, amount: { type: "number", minimum: 0 }, lines: { type: "array", items: { type: "object", properties: { sku: { type: "string" }, qty: { type: "integer" } } } } }, required: ["customer_id", "amount", "currency"] } }, null, 2),
        mustPass: function (t) { try { return JSON.parse(t).strict === true; } catch (e) { return false; } } },
      { task: "This strict schema has a nested object problem and a bound that strict tools can't enforce.", text: JSON.stringify({ name: "schedule_delivery", description: "Schedule a delivery slot for an order. Use when the customer picks a delivery time. Returns the confirmed slot.", strict: true, input_schema: { type: "object", additionalProperties: false, properties: { order_id: { type: "string", description: "Order ID" }, slot: { type: "object", description: "Requested slot", properties: { date: { type: "string" }, hour: { type: "integer", maximum: 23 } }, required: ["date", "hour"] } }, required: ["order_id", "slot"] } }, null, 2) }
    ]
  }));

  LABS.push(workbench({
    id: "wb-skill", title: "Workbench: SKILL.md", icon: "🧩",
    summary: "Write an Agent Skill file: valid frontmatter, a name that matches its folder, a description that says what it does and when to use it, and a lean body.",
    courses: ["agent-skills", "ccdv-code", "ccar-claude-code", "claude-cowork"],
    brief: "Edit the SKILL.md text and press <b>Check</b>. Fix two broken skills to complete the workbench.",
    validate: validateSkill,
    example: "---\nname: release-notes\ndescription: Draft release notes from merged pull requests. Use when the user asks for release notes, a changelog entry or \"what shipped this week\".\nallowed-tools: Bash(git log:*), Read\n---\n# Release notes\n\n1. Run `git log --merges --since=\"1 week ago\"` to list merged PRs.\n2. Group changes into Added, Changed and Fixed.\n3. Write one line per change in plain language; link PR numbers.\n4. Check every PR in the log appears exactly once.\n",
    challenges: [
      { task: "Claude never triggers this skill, and the validator flags the header. Fix it.", text: "---\nName: Sales Report Builder\ndescription: Reports.\n---\n# Sales report\nBuild the weekly sales report from data/sales.csv.\n" },
      { task: "This skill doesn't load at all. Repair its structure.", text: "# Brand check\nname: brand-check\ndescription: Check documents against brand rules. Use when asked to review copy for brand voice.\n\nSteps: read reference/brand.md, then list issues.\n" }
    ]
  }));

  LABS.push(workbench({
    id: "wb-hooks", title: "Workbench: Claude Code Hooks", icon: "🪝", json: true,
    summary: "Configure hooks in settings.json: valid events, matchers for tool events, command entries, and the classic patterns — auto-format after edits, block protected files, gate on tests.",
    courses: ["claude-code-in-action", "ccdv-code", "ccar-claude-code", "ai-native-sdlc"],
    brief: "Edit the settings JSON and press <b>Check</b>. Fix two broken configurations to complete the workbench.",
    validate: validateHooks,
    example: JSON.stringify({ hooks: { PostToolUse: [{ matcher: "Edit|Write", hooks: [{ type: "command", command: "jq -r '.tool_input.file_path' | xargs npx prettier --write" }] }], PreToolUse: [{ matcher: "Edit|Write", hooks: [{ type: "command", command: "./scripts/block-protected-paths.sh" }] }], Stop: [{ hooks: [{ type: "command", command: "./scripts/run-tests-or-block.sh", timeout: 300 }] }] } }, null, 2),
    challenges: [
      { task: "Formatting never runs after edits. Find the mistakes.", text: JSON.stringify({ hooks: { AfterEdit: [{ matcher: "Edit|Write", hooks: [{ type: "shell", command: "npx prettier --write ." }] }] } }, null, 2) },
      { task: "This test gate is misconfigured. Make it valid.", text: JSON.stringify({ hooks: { Stop: [{ hooks: [] }], PreToolUse: [{ hooks: [{ type: "command", command: "" }] }] } }, null, 2) }
    ]
  }));

  LABS.push(workbench({
    id: "wb-mcp", title: "Workbench: MCP JSON-RPC Messages", icon: "📡", json: true,
    summary: "Write MCP protocol messages by hand: requests, responses and notifications for initialize, tools/list, tools/call, resources/read and progress.",
    courses: ["mcp-intro", "mcp-advanced", "ccdv-tools", "ccar-tools-mcp"],
    brief: "Edit one message or an array of messages and press <b>Check</b>. Fix two broken exchanges to complete the workbench.",
    validate: validateMcp,
    example: JSON.stringify([{ jsonrpc: "2.0", id: 7, method: "tools/call", params: { name: "read_doc", arguments: { doc_id: "q3-report" }, _meta: { progressToken: "t7" } } }, { jsonrpc: "2.0", method: "notifications/progress", params: { progressToken: "t7", progress: 50, total: 100 } }, { jsonrpc: "2.0", id: 7, result: { content: [{ type: "text", text: "Revenue grew 12%…" }], isError: false } }], null, 2),
    challenges: [
      { task: "A client sent these and the server ignored them. Fix the messages.", text: JSON.stringify([{ jsonrpc: "2", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18" } }, { jsonrpc: "2.0", id: 2, method: "notifications/initialized" }], null, 2) },
      { task: "This tool call and its response are malformed. Repair both.", text: JSON.stringify([{ jsonrpc: "2.0", method: "tools/call", params: { tool: "read_doc", arguments: "q3-report" } }, { jsonrpc: "2.0", id: 3, result: { content: [] }, error: { code: -32602, message: "Unknown tool" } }], null, 2) }
    ]
  }));

  LABS.push(workbench({
    id: "wb-subagent", title: "Workbench: Subagent Definition", icon: "🤖",
    summary: "Write a Claude Code subagent file: a description that steers delegation, least-privilege tools, and a system prompt with an output format and obstacle reporting.",
    courses: ["agents-sdk", "ccdv-agents", "ccar-agentic", "claude-code-in-action"],
    brief: "Edit the agent file and press <b>Check</b>. Fix two broken subagents to complete the workbench.",
    validate: validateSubagent,
    example: "---\nname: security-reviewer\ndescription: Reviews changed code for security issues. Use after edits to auth, payments or input handling. You must tell it exactly which files to review.\ntools: Read, Grep, Glob, Bash\nmodel: sonnet\n---\nYou are a senior application-security reviewer. Review only the files you're given (use git diff to see changes).\n\n## Output format\n- Summary\n- Critical issues (file:line, why, fix)\n- Other issues\n- Obstacles encountered (setup quirks, commands that needed flags)\n- Verdict: ready to merge or changes required\n",
    challenges: [
      { task: "This reviewer keeps editing files and runs for ages. Fix the definition.", text: "---\nname: Code Reviewer\ndescription: Reviews code\ntools: Read, Grep, Glob, Edit, Write, Bash\n---\nReview the code and make it better.\n" },
      { task: "This file is ignored by Claude Code. Make it a valid subagent.", text: "name: docs-writer\ndescription: Writes docs.\n\nWrite documentation for the module.\n" }
    ]
  }));

  window.CAIRN_VALIDATORS = { messages: validateMessages, tool: validateTool, skill: validateSkill, hooks: validateHooks, mcp: validateMcp, subagent: validateSubagent };
})();
