package dev.epersonf.deck

import java.util.Properties

data class AndroidUpdateManifest(
    val packageName: String,
    val versionCode: Long,
    val versionName: String,
    val apkName: String,
    val sha256: String,
) {
    companion object {
        fun parse(text: String): AndroidUpdateManifest {
            val values = Properties().apply { load(text.reader()) }
            val packageName = values.getProperty("package")?.trim().orEmpty()
            val versionCode = values.getProperty("versionCode")?.toLongOrNull()
                ?: throw IllegalArgumentException("Missing Android version code")
            val versionName = values.getProperty("versionName")?.trim().orEmpty()
            val apkName = values.getProperty("apk")?.trim().orEmpty()
            val sha256 = values.getProperty("sha256")?.trim()?.lowercase().orEmpty()
            require(packageName.matches(Regex("[A-Za-z][A-Za-z0-9_.]{2,180}"))) { "Invalid package name" }
            require(versionCode > 0) { "Invalid Android version code" }
            require(versionName.matches(Regex("[0-9]+(?:\\.[0-9]+){1,3}(?:[-+][A-Za-z0-9.-]+)?"))) { "Invalid version name" }
            require(apkName.matches(Regex("ai-cli-deck-android-[A-Za-z0-9.-]+\\.apk"))) { "Invalid APK file name" }
            require(sha256.matches(Regex("[a-f0-9]{64}"))) { "Invalid APK SHA-256" }
            return AndroidUpdateManifest(packageName, versionCode, versionName, apkName, sha256)
        }
    }
}
