package dev.epersonf.deck

/** Turns what Android remembers about a dead app process into a runtime event line the server journal understands. */
object ExitReport {
    private val reasons = mapOf(
        1 to "EXIT_SELF", 2 to "SIGNALED", 3 to "LOW_MEMORY", 4 to "CRASH", 5 to "CRASH_NATIVE", 6 to "ANR",
        7 to "INITIALIZATION_FAILURE", 8 to "PERMISSION_CHANGE", 9 to "EXCESSIVE_RESOURCE_USAGE", 10 to "USER_REQUESTED",
        11 to "USER_STOPPED", 12 to "DEPENDENCY_DIED", 13 to "OTHER", 14 to "FREEZER", 15 to "PACKAGE_STATE_CHANGE",
        16 to "PACKAGE_UPDATED",
    )
    /** For these reasons `status` is a signal number, otherwise it is an exit code. */
    private val signalReasons = setOf(2, 3, 5, 9)

    fun line(reason: Int, status: Int, description: String?, rssKb: Long): String {
        val name = reasons[reason] ?: "UNKNOWN($reason)"
        val signal = if (reason in signalReasons) " signal=$status" else ""
        val rc = if (reason in signalReasons) 128 + status else status
        val note = description?.takeIf { it.isNotBlank() }?.let { " description=${it.take(200)}" } ?: ""
        return "app process exited reason=$name$signal rc=$rc rss=${rssKb}kB$note"
    }
}
