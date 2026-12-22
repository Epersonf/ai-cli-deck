package dev.epersonf.deck

import org.junit.Assert.assertEquals
import org.junit.Test

class UpdateInstallRecoveryTest {
    @Test fun returnsToInstallerAfterPermissionSettingsAreGranted() {
        assertEquals(UpdateInstallRecoveryAction.AUTO_START, UpdateInstallRecovery.action(true, true, true))
    }

    @Test fun keepsAResumeButtonWhenInstallerWasClosedOrPermissionWasDenied() {
        assertEquals(UpdateInstallRecoveryAction.OFFER_RESUME, UpdateInstallRecovery.action(true, false, true))
        assertEquals(UpdateInstallRecoveryAction.OFFER_RESUME, UpdateInstallRecovery.action(true, true, false))
    }

    @Test fun clearsMissingApkState() {
        assertEquals(UpdateInstallRecoveryAction.NONE, UpdateInstallRecovery.action(false, true, true))
    }
}
