package dev.epersonf.deck

import org.junit.Assert.assertEquals
import org.junit.Test

class ExitReportTest {
    @Test fun lowMemoryKillReportsSignalAndShellStyleExitCode() {
        assertEquals(
            "app process exited reason=LOW_MEMORY signal=9 rc=137 rss=2400000kB description=empty #17",
            ExitReport.line(3, 9, "empty #17", 2_400_000),
        )
    }

    @Test fun selfExitKeepsTheExitCodeWithoutSignal() {
        assertEquals("app process exited reason=EXIT_SELF rc=0 rss=100kB", ExitReport.line(1, 0, "  ", 100))
    }

    @Test fun unknownReasonIsStillReported() {
        assertEquals("app process exited reason=UNKNOWN(99) rc=7 rss=0kB", ExitReport.line(99, 7, null, 0))
    }
}
