package com.cairnlearn.app

import android.annotation.SuppressLint
import android.app.Activity
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.os.Build
import android.os.Bundle
import android.view.HapticFeedbackConstants
import android.view.View
import android.view.WindowInsets
import android.view.WindowInsetsController
import android.webkit.JavascriptInterface
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.window.BackEvent
import android.window.OnBackAnimationCallback
import android.window.OnBackInvokedCallback
import android.window.OnBackInvokedDispatcher
import org.json.JSONObject

/**
 * A thin native shell around the offline web bundle.
 *
 * Android 15+ / 17 integration, with no extra permissions:
 *  - edge-to-edge drawing, with system-bar, cutout and keyboard insets passed to CSS
 *  - predictive back: the gesture's progress drives an in-page preview animation
 *  - Material You dynamic color (optional, chosen in Settings)
 *  - system haptics through View.performHapticFeedback, which respects the user's haptics setting
 */
class MainActivity : Activity() {

    private lateinit var web: WebView
    private lateinit var root: FrameLayout
    private val prefs by lazy { getSharedPreferences("cairn", Context.MODE_PRIVATE) }
    private var insetsJs = ""
    private var canGoBack = false
    private var backCallback: Any? = null

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        goEdgeToEdge()

        web = WebView(this).apply {
            setBackgroundColor(Color.parseColor("#0B0E13"))
            overScrollMode = View.OVER_SCROLL_NEVER
            isVerticalScrollBarEnabled = false
            isHapticFeedbackEnabled = true
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = true
            settings.cacheMode = WebSettings.LOAD_NO_CACHE
            settings.textZoom = 100
            addJavascriptInterface(Bridge(), "AndroidBridge")
            webViewClient = object : WebViewClient() {
                override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                    val url = request.url
                    if (url.scheme == "file") return false
                    // External links (e.g. official docs) open in the user's browser.
                    runCatching { startActivity(Intent(Intent.ACTION_VIEW, url)) }
                    return true
                }

                override fun onPageFinished(view: WebView, url: String?) {
                    if (insetsJs.isNotEmpty()) view.evaluateJavascript(insetsJs, null)
                }
            }
        }
        root = FrameLayout(this).apply {
            setBackgroundColor(Color.parseColor("#0B0E13"))
            addView(web, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT))
        }
        setContentView(root)
        applyBars(true)
        listenForInsets()

        if (savedInstanceState != null) web.restoreState(savedInstanceState)
        else web.loadUrl("file:///android_asset/index.html")
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        web.saveState(outState)
    }

    // ---------- edge-to-edge and insets ----------

    @Suppress("DEPRECATION")
    private fun goEdgeToEdge() {
        window.statusBarColor = Color.TRANSPARENT
        window.navigationBarColor = Color.TRANSPARENT
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            window.isNavigationBarContrastEnforced = false
            window.isStatusBarContrastEnforced = false
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            window.setDecorFitsSystemWindows(false)
        } else {
            window.decorView.systemUiVisibility = window.decorView.systemUiVisibility or
                View.SYSTEM_UI_FLAG_LAYOUT_STABLE or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN or View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
        }
    }

    @Suppress("DEPRECATION")
    private fun listenForInsets() {
        root.setOnApplyWindowInsetsListener { _, insets ->
            val d = resources.displayMetrics.density
            val l: Int; val t: Int; val r: Int; val b: Int; val ime: Int
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                val bars = insets.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.displayCutout())
                l = bars.left; t = bars.top; r = bars.right; b = bars.bottom
                ime = insets.getInsets(WindowInsets.Type.ime()).bottom
            } else {
                l = insets.systemWindowInsetLeft; t = insets.systemWindowInsetTop; r = insets.systemWindowInsetRight
                b = insets.stableInsetBottom; ime = (insets.systemWindowInsetBottom - b).coerceAtLeast(0)
            }
            // The keyboard shrinks the WebView; the bars are drawn over and handled in CSS.
            val keyboardOpen = ime > b
            web.setPadding(0, 0, 0, 0)
            (web.layoutParams as FrameLayout.LayoutParams).let { lp ->
                val bottom = if (keyboardOpen) ime else 0
                if (lp.bottomMargin != bottom) { lp.bottomMargin = bottom; web.layoutParams = lp }
            }
            val cssBottom = if (keyboardOpen) 0f else b / d
            insetsJs = "window.cairnInsets&&cairnInsets(${t / d},${r / d},$cssBottom,${l / d})"
            web.evaluateJavascript(insetsJs, null)
            insets
        }
    }

    // ---------- predictive back ----------

    private fun updateBackCallback() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) return
        val dispatcher = onBackInvokedDispatcher
        val existing = backCallback as OnBackInvokedCallback?
        if (canGoBack && existing == null) {
            val cb: OnBackInvokedCallback = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
                object : OnBackAnimationCallback {
                    override fun onBackStarted(e: BackEvent) = js("window.cairnBack&&cairnBack.progress(0,${e.swipeEdge == BackEvent.EDGE_LEFT})")
                    override fun onBackProgressed(e: BackEvent) = js("window.cairnBack&&cairnBack.progress(${e.progress},${e.swipeEdge == BackEvent.EDGE_LEFT})")
                    override fun onBackCancelled() = js("window.cairnBack&&cairnBack.cancel()")
                    override fun onBackInvoked() = goBackInPage()
                }
            } else {
                OnBackInvokedCallback { goBackInPage() }
            }
            dispatcher.registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, cb)
            backCallback = cb
        } else if (!canGoBack && existing != null) {
            // On Home, let the system play its own back-to-home animation.
            dispatcher.unregisterOnBackInvokedCallback(existing)
            backCallback = null
        }
    }

    private fun goBackInPage() =
        js("(window.cairnBack?cairnBack.commit():(window.appBack&&appBack()))")

    @Deprecated("Used only below Android 13; newer versions use OnBackInvokedCallback")
    override fun onBackPressed() {
        web.evaluateJavascript("(window.appBack && window.appBack()) ? 'y' : 'n'") { result ->
            if (result?.contains("y") != true) finish()
        }
    }

    private fun js(code: String) { web.evaluateJavascript(code, null) }

    // ---------- system bar icons ----------

    @Suppress("DEPRECATION")
    private fun applyBars(dark: Boolean) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            val mask = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS or WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS
            window.insetsController?.setSystemBarsAppearance(if (dark) 0 else mask, mask)
        } else {
            var flags = window.decorView.systemUiVisibility
            flags = if (dark) flags and View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR.inv() and View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR.inv()
            else flags or View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR or View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR
            window.decorView.systemUiVisibility = flags
        }
        val bg = Color.parseColor(if (dark) "#0B0E13" else "#F4F6F9")
        if (::root.isInitialized) root.setBackgroundColor(bg)
        window.decorView.setBackgroundColor(bg)
    }

    private fun color(id: Int) = String.format("#%06X", 0xFFFFFF and getColor(id))

    /** Bridge methods are called by curriculum/web/app.js. Keep names in sync. */
    inner class Bridge {
        /** Native storage so progress survives app updates and WebView data clears. */
        @JavascriptInterface
        fun save(json: String) { prefs.edit().putString("state", json).apply() }

        @JavascriptInterface
        fun load(): String = prefs.getString("state", "") ?: ""

        @JavascriptInterface
        fun setDark(dark: Boolean) { runOnUiThread { applyBars(dark) } }

        /** The page tells us whether Back should stay in-app (any screen but Home). */
        @JavascriptInterface
        fun setCanGoBack(value: Boolean) { runOnUiThread { canGoBack = value; updateBackCallback() } }

        /** Material You palette from the wallpaper (Android 12+), or "" when unavailable. */
        @JavascriptInterface
        fun dynamicColors(): String {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) return ""
            return JSONObject()
                .put("accent", color(android.R.color.system_accent1_200))
                .put("accent2", color(android.R.color.system_accent3_200))
                .put("accentLight", color(android.R.color.system_accent1_600))
                .put("accent2Light", color(android.R.color.system_accent3_600))
                .toString()
        }

        @JavascriptInterface
        fun haptic(kind: String) {
            val r = Build.VERSION.SDK_INT >= Build.VERSION_CODES.R
            val constant = when (kind) {
                "confirm", "success" -> if (r) HapticFeedbackConstants.CONFIRM else HapticFeedbackConstants.VIRTUAL_KEY
                "reject" -> if (r) HapticFeedbackConstants.REJECT else HapticFeedbackConstants.LONG_PRESS
                else -> if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) HapticFeedbackConstants.SEGMENT_TICK else HapticFeedbackConstants.CLOCK_TICK
            }
            runOnUiThread { web.performHapticFeedback(constant) }
        }
    }
}
