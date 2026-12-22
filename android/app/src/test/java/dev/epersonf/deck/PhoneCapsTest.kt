package dev.epersonf.deck

import android.Manifest
import org.junit.Assert.assertTrue
import org.junit.Test

class PhoneCapsTest {
    @Test fun flashlightRequiresAndroidCameraPermission() {
        val flashlight = PhoneCaps.all.single { it.id == "torch" }
        assertTrue(flashlight.permissions.contains(Manifest.permission.CAMERA))
    }
}
