plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// Version and signing come from CI environment variables (see .github/workflows/build-apk.yml).
val ciVersionCode = System.getenv("APP_VERSION_CODE")?.toIntOrNull() ?: 1
val ciVersionName = System.getenv("APP_VERSION_NAME") ?: "1.0.0-dev"
val releaseKeystore = System.getenv("SIGNING_KEYSTORE_PATH")?.let { file(it) }?.takeIf { it.exists() }

android {
    namespace = "com.cairnlearn.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.cairnlearn.app"
        minSdk = 26
        targetSdk = 35  // Android 15+: edge-to-edge and predictive back are handled in MainActivity
        versionCode = ciVersionCode
        versionName = ciVersionName
    }

    signingConfigs {
        if (releaseKeystore != null) {
            create("release") {
                storeFile = releaseKeystore
                storePassword = System.getenv("SIGNING_STORE_PASSWORD")
                keyAlias = System.getenv("SIGNING_KEY_ALIAS")
                keyPassword = System.getenv("SIGNING_KEY_PASSWORD")
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            // A real keystore (from repository secrets) is used when configured, so updates install
            // over previous versions. Without one, the build falls back to a throwaway debug key.
            signingConfig = signingConfigs.findByName("release") ?: signingConfigs.getByName("debug")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
}
