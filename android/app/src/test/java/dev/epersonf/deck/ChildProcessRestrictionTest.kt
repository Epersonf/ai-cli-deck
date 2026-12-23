package dev.epersonf.deck

import org.junit.Assert.assertEquals
import org.junit.Test

class ChildProcessRestrictionTest {
    @Test fun theMonitorBeingOffMeansTheRestrictionIsLifted() {
        assertEquals(ChildProcessRestriction.LIFTED, ChildProcessRestriction.fromMonitorSetting("0"))
        assertEquals(ChildProcessRestriction.LIFTED, ChildProcessRestriction.fromMonitorSetting("false"))
        assertEquals(ChildProcessRestriction.LIFTED, ChildProcessRestriction.fromMonitorSetting(" FALSE "))
    }

    @Test fun theMonitorBeingOnMeansTheRestrictionIsActive() {
        assertEquals(ChildProcessRestriction.ACTIVE, ChildProcessRestriction.fromMonitorSetting("1"))
        assertEquals(ChildProcessRestriction.ACTIVE, ChildProcessRestriction.fromMonitorSetting("true"))
    }

    @Test fun anythingElseIsUnknownSoNoWarningIsInvented() {
        assertEquals(ChildProcessRestriction.UNKNOWN, ChildProcessRestriction.fromMonitorSetting(null))
        assertEquals(ChildProcessRestriction.UNKNOWN, ChildProcessRestriction.fromMonitorSetting(""))
        assertEquals(ChildProcessRestriction.UNKNOWN, ChildProcessRestriction.fromMonitorSetting("maybe"))
    }
}
