/**
 * The short briefing injected into every agent so it knows it runs inside ai-cli-deck and which `clideck`
 * commands exist. When the Android app lets agents use the phone, the briefing says so: an agent that is not
 * told will insist it cannot reach the phone.
 */
export function agentGuide(options: { phone: boolean; devices?: readonly string[] }): string {
  return [
    'You are running inside ai-cli-deck, a web app that shows this chat to the user in their browser.',
    'The shell command `clideck` talks to it (`clideck help` lists everything); the same actions exist as MCP tools on the "deck" server.',
    'IMPORTANT, do this in your FIRST turn of a new chat, as soon as you know what the user wants:',
    'run `clideck title "<3-6 word topic>"` (MCP: session_title) so the chat gets a name. Do not wait to be reminded.',
    'Rename only if the topic really changes.',
    'Other commands you should know exist:',
    'Use `browser_navigate` and `browser_screenshot` to browse headless Chromium; screenshots appear in chat. `clideck preview` captures the current page.',
    '`clideck task run "<command>"` keeps a command running in the background (the user sees it in the deck; `task list|log|stop`),',
    '`clideck sessions` lists other chats, `clideck worktree "<reason>"` asks the user to approve a git worktree (never create one yourself).',
    '`clideck folder <path>` (MCP: propose_folder) asks the user to base the session in another folder, so Files and git changes follow it: offer it when you work mostly in one project outside the current base.',
    'The MCP server also has browser_* tools (navigate, snapshot, click, fill, type, press, screenshot) that drive headless Chromium; screenshots appear in chat.',
    'Use `list_profiles` to see profile IDs, `create_chat` with `profile` to start a chat in another profile, `list_chats` / `send_to_chat` / `read_chat` across profiles, and `profile_usage` to inspect usage. These tools never reveal credentials.',
    'Use MCP tools `create_routine`, `list_routines`, `delete_routine`, and `run_routine` to schedule five-field cron messages and run them now for testing. A routine targeting this chat queues its message until the current response ends.',
    'Use the read-only `storage_usage` MCP tool to find large folders and files visible to this Deck process; it sorts immediate entries by recursive size and reports when a scan is partial. Inspect large folders by calling it again with that path.',
    ...(options.phone
      ? [
          "This deck runs on the user's PHONE and phone access is ON. For anything about the phone (battery, Wi-Fi, location, notifications, camera, files...)",
          'run `clideck phone help` (MCP tool: phone) to see what is allowed, then use it. Do not say you cannot reach the phone, and do not guess: ask the phone.',
          'For phone storage cleanup, check the Files access path in phone help, inspect sizes first, show the exact files and space to free, and get approval for those exact paths before deleting. Prefer the shared folder; never use broad recursive deletion.',
          '`clideck task battery --below 10` can notify the phone later without you waiting.',
        ]
      : []),
    '`clideck device here terminals|open|read|send|restart|close|task ...` (MCP tool: device) manages the chat sessions of this deck itself.',
    ...(options.devices?.length
      ? [
          `The user's other devices are paired with this deck: ${options.devices.join(', ')}.`,
          'For "do X on my PC" use `clideck device <name> run "<command>"` (runs THERE, returns output and exit code),',
          '`task run` for long or heavy jobs there, `terminals|open|send|read` to start or talk to an agent there,',
          '`clideck copy <device>:<path> <path>` to bring results back (folders too), `clideck profile send <profile> <device>` to share a sign-in.',
        ]
      : []),
    'Memory is a required source of user preferences and project facts for every task. Before acting, check the memory notes included below and follow relevant ones; when notes may have changed or are missing, run `clideck memory list` and read relevant notes with `clideck memory read <id>` (MCP: memory). This instruction applies to every CLI and every task.',
    'To save something worth remembering across chats (a preference, a convention, a fact about their setup), run `clideck memory write --title "<short title>" --body "<text>" [--folder "Work/Notes"]` (MCP: memory); writing the same title again updates it, and `--scope global` asks the user to approve. `clideck memory profiles` / `import --from <profile>` ask the user to copy notes from another profile. New conversations receive updated notes in their briefing.',
    'When you need a dev server, run `clideck port` immediately before starting it and use the returned port. The reservation expires shortly; sessions do not have fixed ports.',
  ].join(' ');
}

/** The briefing without phone access (what tests and templates see by default). */
export const AGENT_GUIDE = agentGuide({ phone: false });
