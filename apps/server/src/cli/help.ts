export const HELP = `clideck - talk to the ai-cli-deck that runs this terminal

Usage: clideck <command> [arguments]

Commands:
  help                     Show this help
  whoami                   This session: id, CLI, folder, port
  sessions                 Other sessions open in the deck
  title ["<name>"]         Name this terminal in the deck (no argument: print the current name)
  task run "<cmd>" | battery --below N | list | stop <id> | log <id>
                           Background jobs: a command that keeps running, or a watcher that notifies the phone
  mcp list | reload        Custom MCP servers of this profile; reload loads the current ones into this chat (no new chat)
  phone battery|device|memory|storage|sensors|network|torch|notify "<text>"
  phone call clock alarm|timer|dismiss|show [--hour 7 --minute 30 | --minutes 10] [--label T]
                           The phone running the deck (only when enabled in the Android app settings)
  devices                  This deck ("here") and the devices paired with it (your PC, your phone...)
  device <name|here> run "<cmd>" | terminals | open | send | read | restart | close | task ... | profiles
                           Act on a device: run a command there, use its terminals and background tasks
  copy <[device:]path> <[device:]path>
                           Copy a file or folder between devices (e.g. clideck copy PC:~/out ./)
  profile send <profile> <device>
                           Send a profile with its sign-in/API key to another device
  memory list|read <id>|write --title T --body B [--folder F] [--scope global]|delete <id>|profiles|import --from <profile> ...
                           The deck's notes for every chat and for this profile (global writes and imports need approval)
  skill list|read <name>   List enabled skills or load one on demand
  meta [get|set|del ...]   Notes kept with this terminal (no argument: list them)
  port                     Reserve a free server port when needed
  preview                  Capture the current headless browser page in chat
  worktree "<reason>"      Ask the user to create a git worktree (needs approval)
  folder <path> ["<reason>"]
                           Ask the user to base this session in another folder (needs approval)
  status <requestId>       Check an approval request: pending, approved or rejected
  profile add "<name>" <template> [--url <api-base-url>]
                           Clean agent profile from a template (claude, codex, claude-deepseek, ...)
  setup <provider>         Download a CLI (claude, codex...); it signs you in itself on first run
  install [--force]        Add /clideck slash commands for Claude Code and Codex

Examples:
  clideck preview
  clideck worktree "refactor the auth module in isolation"
  clideck status 4f2a9c1e

Nothing here runs git or edits files by itself: a worktree is only created after
the user presses Approve in the deck.`;
