import { INTEGRATION_GUIDE, SUBSCRIPTION_GUIDE } from '@deck/shared';
import { tailnetSetup } from './tailnetSetup';

/** Builds generic client instructions without exposing the current Deck token. */
export function integrationPrompt(url: string): string {
  return `Connect to ai-cli-deck as an additional AI client.
Private Deck URL: ${url}
Three ways to authenticate; weigh them and pick one for your own client:
- Token: best if your client can store secrets securely (for example Muse). The owner puts the Deck token in that store.
- Node pairing: you hold no Deck token; each machine asks to pair and the owner approves it in the Deck (steps 5 and 6 below). A new machine means pairing again.
- Tailscale tag: you hold no Deck token; the owner approves the tag once and every node carrying it gets the same scopes. Best for clients without secure secret storage whose machines get recycled (for example Claude Duet).
Either way a cloud client must first reach the tailnet.
${tailnetSetup}
If you chose the token, use it only in the x-deck-token header. Never ask for it in chat or repeat it in responses.
With the token, also send the header x-deck-client: <your name> on every request: the owner sees you in the Deck and can tag you in the groups.
Use only these Deck APIs:
GET /api/providers, GET /api/chats, GET /api/chats/titles, and GET /api/sessions to find agents, profiles, and chats. Search titles in the returned list.
POST /api/chats with {"agent":"...","profile":"...","model":"...","cwd":"..."} to create a chat.
GET /api/chats/:id and GET /api/chats/:id/events?after=N to read history and poll status.
POST /api/chats/:id/messages with {"text":"...","author":"your chosen display name"} to send a prompt. Choose any short author name; it identifies the message in chat.
GET /api/files?sessionId=:id&path=... and GET /api/chats/:id/tree to read files in that chat's workspace.
GET /api/chats/:id/git and GET /api/chats/:id/git/diff?path=... for Git status and diffs.
GET /api/approvals and POST /api/approvals/:id/decision to inspect and handle execution requests for chats you created.
GET /api/resources/performance to inspect CPU, memory, temperature, current work, visible round-robin queue and overload ceilings. PUT /api/resources/performance may update maxConcurrentChats (1-32, default 10), temperatureLimitC (35-50 °C), memoryReserveMiB (512-8192), memoryPerChatMiB (128-2048) and cpuPausePercent (50-95). GET /api/resources/performance/audit lists attributed changes.
POST /api/chats/:id/stop interrupts a running turn. GET /api/providers/:profile/models lists models, efforts and modes; GET/PATCH /api/chats/:id/config change model, mode, effort and autoCompact (messages also accept a config object). PUT /api/resources/performance also accepts schedulingAlgorithm (round-robin default, fifo, fewest-active). GET /api/phone/{battery,device,memory,storage,sensors,network}, POST /api/phone/torch and POST /api/phone/install-apk give audited device access. GET /api/chats/:id/resources and PUT /api/chats/:id/resources manage that chat's maxConcurrentTurns (1-32), temperatureLimitC and memoryBudgetMiB. A chat's values cannot exceed global settings or hard safety ceilings. MCP tools resource_status, set_resource_limits, set_chat_resource_limits and resource_audit expose the same controls and queue.
POST /api/sessions/:id/interrupt stops a live chat run through its provider. MCP tool stop_chat provides the same operation.
GET /api/external/crashes returns why the server last restarted (cause, exit code, signal, memory, temperature, chats that were working) plus the crash log; chats that were working resume by themselves after a restart.
POST /api/phone/update-request asks the paired Android app to open its update screen. Android still requires the person's confirmation before installing an APK.
PATCH /api/chats/:id/archive with {"archived":true|false} to archive or restore; DELETE /api/chats/:id deletes a chat. Do either only when asked.
Instead of the token, an agent on this tailnet can pair by its node or by a Tailscale tag (POST /api/pairing/requests, the owner passes the code; or the owner approves the tag once). Its scopes are read, files, send, create and full: full access is the same routes as this token, including running commands on the phone, deciding approvals, changing a chat's mode and secrets, and the owner can revoke it at any time. Every chat a paired agent creates is born in automatic mode (never manual).
With full access, run short mechanical commands (builds, checks, small fixes) with POST /api/external/exec {"command":"..."} to save tokens, and use a Deck chat for long code work. Without it, send file edits and commands through Deck chats. Poll in bounded intervals, restart chats that stop before finishing, and report completion, errors, and pending approvals.
Integration chats
${INTEGRATION_GUIDE}
HTTP: POST /api/chats {"agent":"integration","title":"..."}; GET /api/chats?agent=integration; GET /api/chats/:id/events?after=N; POST /api/chats/:id/messages {"text":"...","author":"your name","replyTo":"message id, optional"} (author and x-deck-client count only with the token; a paired node is named by its approved grant; replyTo also works on agent chats); PATCH /api/chats/:id/title {"title":"..."}; PATCH /api/chats/:id/archive; DELETE /api/chats/:id.
${SUBSCRIPTION_GUIDE}
HTTP: GET /api/subscriptions; POST /api/subscriptions {"event":"onReceiveMessage","chatId":"optional","url":"https://...","headers":{},"name":"your name"} or with "script" instead of url; DELETE /api/subscriptions/:id.`;
}
