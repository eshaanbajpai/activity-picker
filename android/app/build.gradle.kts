import javax.inject.Inject

plugins {
    id("com.android.application")
}

android {
    namespace = "com.activitypicker.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.activitypicker.app"
        minSdk = 26 // Android 8.0
        targetSdk = 34
        versionCode = 1 // raise this for each new version
        versionName = "1.0"
    }

    // Sign every build with the same test key, so a new version
    // can be installed over an old one. Not for the Play Store.
    signingConfigs {
        getByName("debug") {
            storeFile = file("debug.keystore")
            storePassword = "android"
            keyAlias = "androiddebugkey"
            keyPassword = "android"
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

// Copies the website from the repo's main folder into the app, so the
// site and the app always use the same files.
abstract class CopySite : DefaultTask() {
    @get:InputFiles
    abstract val siteFiles: ConfigurableFileCollection

    @get:OutputDirectory
    abstract val outputDir: DirectoryProperty

    @get:Inject
    abstract val files: FileSystemOperations

    @TaskAction
    fun copy() {
        files.sync {
            from(siteFiles)
            into(outputDir)
        }
    }
}

val copySite = tasks.register<CopySite>("copySite") {
    siteFiles.from(fileTree(rootDir.parentFile) { include("*.html", "css/**", "js/**", "images/**") })
}

androidComponents {
    onVariants { variant ->
        variant.sources.assets?.addGeneratedSourceDirectory(copySite, CopySite::outputDir)
    }
}
