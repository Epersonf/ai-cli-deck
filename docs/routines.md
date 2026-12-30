# Routines

Ask an agent in chat to create a routine. It uses a five-field cron expression, a message, an optional title, an optional IANA time zone, and an optional target chat. Without a target, the current chat is used. Agents can create, list, delete, and run routines through the Deck MCP tools.

Settings > Routines lists each title, schedule, time zone, next run, chat, last result, and message. Use **Run now** to test a routine. A manual run records the normal last-run result and does not alter the cron schedule or next run. If it targets the chat making the tool call, the message waits until that response ends.

Routines are stored in the Deck SQLite state database and run in the server process. The server checks schedules every 20 seconds. Runs missed while the server is off are skipped after restart. The phone stays awake while any routine exists.

The app reports its browser time zone to the Deck. A routine without an explicit time zone uses that setting, or the server time zone before the app reports one.
