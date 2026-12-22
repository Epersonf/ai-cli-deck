package dev.epersonf.deck

import org.junit.Assert.assertEquals
import org.junit.Assert.assertThrows
import org.junit.Test

class AndroidUpdateManifestTest {
    @Test fun parsesReleaseManifestAndKeepsVersionCodeMonotonic() {
        val manifest = AndroidUpdateManifest.parse("""
            package=dev.epersonf.deck
            versionCode=10011
            versionName=0.1.11
            apk=ai-cli-deck-android-0.1.11.apk
            sha256=${"a".repeat(64)}
        """.trimIndent())
        assertEquals("dev.epersonf.deck", manifest.packageName)
        assertEquals(10011L, manifest.versionCode)
        assertEquals("0.1.11", manifest.versionName)
    }

    @Test fun rejectsUnsafePackageNameApkNameAndDigest() {
        val valid = "package=dev.epersonf.deck\nversionCode=10011\nversionName=0.1.11\napk=ai-cli-deck-android-0.1.11.apk\nsha256=${"b".repeat(64)}"
        assertThrows(IllegalArgumentException::class.java) { AndroidUpdateManifest.parse(valid.replace("dev.epersonf.deck", "dev/evil.deck")) }
        assertThrows(IllegalArgumentException::class.java) { AndroidUpdateManifest.parse(valid.replace("ai-cli-deck-android-0.1.11.apk", "../update.apk")) }
        assertThrows(IllegalArgumentException::class.java) { AndroidUpdateManifest.parse(valid.replace("b".repeat(64), "short")) }
    }
}
