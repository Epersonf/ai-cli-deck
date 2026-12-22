package dev.epersonf.deck

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class RollbackPolicyTest {
    @Test fun rollsBackAfterThreeEarlyExitsOfAFreshInstallWithAPreviousVersion() {
        assertTrue(RollbackPolicy.shouldRollback(3, freshInstall = true, hasPrevious = true))
    }

    @Test fun neverRollsBackWithoutAPreviousVersionOrAFreshInstallOrEnoughFailures() {
        assertFalse(RollbackPolicy.shouldRollback(5, freshInstall = true, hasPrevious = false))
        assertFalse(RollbackPolicy.shouldRollback(5, freshInstall = false, hasPrevious = true))
        assertFalse(RollbackPolicy.shouldRollback(2, freshInstall = true, hasPrevious = true))
    }

    @Test fun aRolledBackVersionStaysBlocked() {
        assertTrue(RollbackPolicy.isBlocked("0.1.14", "0.1.14"))
        assertFalse(RollbackPolicy.isBlocked("0.1.14", "0.1.15"))
        assertFalse(RollbackPolicy.isBlocked(null, "0.1.15"))
    }
}
