import process from 'node:process';
import { appendFileSync } from 'node:fs';

let buffer = '';
let turnCount = 0;
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  buffer += chunk;
  for (;;) {
    const newline = buffer.indexOf('\n');
    if (newline < 0) break;
    const line = buffer.slice(0, newline);
    buffer = buffer.slice(newline + 1);
    const request = JSON.parse(line);
    if (process.env.EXEC_LOG && request.id !== undefined) appendFileSync(process.env.EXEC_LOG, `${JSON.stringify({ method: request.method, params: request.params })}\n`);
    if (request.method === 'initialize') {
      process.stdout.write(`${JSON.stringify({ id: request.id, result: {} })}\n`);
    } else if (request.method === 'thread/fork') {
      process.stdout.write(`${JSON.stringify({ id: request.id, result: { thread: { id: 'forked-thread' } } })}\n`);
    } else if (request.method === 'turn/start') {
      turnCount += 1;
      const params = request.params;
      const turnId = `turn-${turnCount}`;
      process.stdout.write(`${JSON.stringify({ id: request.id, result: { turn: { id: turnId } } })}\n`);
      process.stdout.write(`${JSON.stringify({ method: 'turn/started', params: { threadId: params.threadId, turn: { id: turnId } } })}\n`);
      process.stdout.write(`${JSON.stringify({ method: 'thread/tokenUsage/updated', params: { threadId: params.threadId, turnId, tokenUsage: { modelContextWindow: 777, last: { inputTokens: 100, cachedInputTokens: 80, outputTokens: 10 } } } })}\n`);
      process.stdout.write(`${JSON.stringify({ method: 'turn/completed', params: { threadId: params.threadId, turnId, turn: { id: turnId, status: 'completed' } } })}\n`);
    } else {
      process.stdout.write(`${JSON.stringify({ id: request.id, result: {} })}\n`);
    }
  }
});
