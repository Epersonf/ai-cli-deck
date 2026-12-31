# Chat observers

Every Deck chat can act as an event subject. A full-access actor can register another chat as its observer. The server sends a message to the observer only when the selected event happens; it does no polling while idle. Delivery uses the normal message queue, so an observer that is answering receives the notice after its current turn.

## MCP

Use `subscribe_chat`:

```json
{
  "event": "onFinish",
  "subjectChatId": "chat-that-finishes",
  "observerChatId": "chat-that-receives-the-notice"
}
```

Use `list_chat_subscriptions` to list links. Pass `observerChatId` to filter by recipient. Use `unsubscribe_chat` with a subscription `id` to remove one link.

## HTTP

The existing authenticated subscription routes accept chat observer links. They use the same API authentication and route checks as the chat routes.

```http
POST /api/subscriptions
Content-Type: application/json

{"event":"onFinish","chatId":"chat-that-finishes","observerChatId":"chat-that-receives-the-notice"}
```

`chatId` is the subject for this subscription. `GET /api/subscriptions` lists links and includes both chat IDs. `DELETE /api/subscriptions/:id` removes a link. The deck owner can manage all links. A paired MCP agent needs full access to create chat observer links.

## Events and limits

Events include `onFinish`, `onError`, `onPermissionRequest`, `onStop`, `onArchive`, and `onDelete`. `onStop` means an active turn was interrupted. `onArchive` means a chat changed to archived state.

Subscriptions are saved in the existing encrypted SQLite subscription store and survive server restarts. The server rejects self-links, duplicate event links, cross-profile links, and any link that would create a cycle. A subject event can have up to four observers; each observer receives at most 30 notices per minute. Deleting a chat removes links where it was the subject or observer.

The event message includes source chat data as untrusted context. It does not grant the observer access to the source chat's full transcript.
