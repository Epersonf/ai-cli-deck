package dev.epersonf.deck

import java.util.Calendar
import org.junit.Assert.assertEquals
import org.junit.Test

class ClockDaysTest {
    @Test fun parsesWeekdayNamesAndTreatsBlankAsOneTime() {
        assertEquals(listOf(Calendar.MONDAY, Calendar.FRIDAY), ClockDays.parse(" Mon,fri,mon"))
        assertEquals(emptyList<Int>(), ClockDays.parse(""))
    }

    @Test(expected = IllegalArgumentException::class) fun rejectsUnknownDay() {
        ClockDays.parse("monday")
    }

    @Test fun clockNeedsNoRuntimePermissionPrompt() {
        assertEquals(emptyList<String>(), PhoneCaps.all.single { it.id == "clock" }.permissions)
    }
}
