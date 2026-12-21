/** Builds generic client instructions without exposing the current Deck token. */
export function integrationPrompt(url: string): string {
  return `Connect to ai-cli-deck as an additional AI client.
Private Deck URL: ${url}
Use the current Deck access token only in the x-deck-token header. Never ask for it in chat or repeat it in responses.
Use only these Deck APIs:
GET /api/providers, GET /api/chats, GET /api/chats/titles, and GET /api/sessions to find agents, profiles, and chats. Search titles in the returned list.
POST /api/chats with {"agent":"...","profile":"...","model":"...","cwd":"..."} to create a chat.
GET /api/chats/:id and GET /api/chats/:id/events?after=N to read history and poll status.
POST /api/chats/:id/messages with {"text":"...","author":"your chosen display name"} to send a prompt. Choose any short author name; it identifies the message in chat.
GET /api/files?sessionId=:id&path=... and GET /api/chats/:id/tree to read files in that chat's workspace.
GET /api/chats/:id/git and GET /api/chats/:id/git/diff?path=... for Git status and diffs.
GET /api/approvals and POST /api/approvals/:id/decision to inspect and handle execution requests for chats you created.
PATCH /api/chats/:id/archive with {"archived":true|false} to archive or restore; DELETE /api/chats/:id deletes a chat. Do either only when asked.
Send file edits and commands through Deck chats, never through a separate execution path. Poll in bounded intervals and report completion, errors, and pending approvals.`;
}
