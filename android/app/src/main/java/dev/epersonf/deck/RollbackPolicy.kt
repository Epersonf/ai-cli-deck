package dev.epersonf.deck

/** When a freshly installed release that keeps failing to start is replaced by the version kept before it. */
object RollbackPolicy {
    const val EARLY_EXITS_BEFORE_ROLLBACK = 3

    fun shouldRollback(consecutiveEarlyExits: Int, freshInstall: Boolean, hasPrevious: Boolean): Boolean =
        freshInstall && hasPrevious && consecutiveEarlyExits >= EARLY_EXITS_BEFORE_ROLLBACK

    /** A release already rolled back from must not be installed again until a newer one ships. */
    fun isBlocked(blockedVersion: String?, bundledVersion: String): Boolean = blockedVersion == bundledVersion
}
