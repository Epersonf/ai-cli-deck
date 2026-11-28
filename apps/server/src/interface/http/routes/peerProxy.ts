import type { Readable } from 'node:stream';
import { PEER_PATH, TOKEN_QUERY } from '@deck/shared';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import type { WebSocket } from 'ws';
import { forwardHeaders, responseHeaders } from '../../../infrastructure/peers/forwardHeaders.js';
import type { Mux } from '../../../infrastructure/peers/mux.js';
import { tunnelRequest, tunnelSocket } from '../../../infrastructure/peers/tunnelClient.js';
import { wsPeerSocket } from '../../../infrastructure/peers/wsPeerSocket.js';
import type { Container } from '../../container.js';

const CLOSE_UNREACHABLE = 4502;

/** The path on the other deck: what follows `/peer/<id>`, with this deck's own token removed. */
function innerPath(request: FastifyRequest): { peer: string; path: string } {
  const params = request.params as { peer: string; '*'?: string };
  const [, query = ''] = request.url.split('?', 2);
  const search = new URLSearchParams(query);
  search.delete(TOKEN_QUERY);
  const rest = search.toString();
  return { peer: params.peer, path: `/${params['*'] ?? ''}${rest ? `?${rest}` : ''}` };
}

const message = (error: unknown): string =>
  error instanceof Error ? error.message : 'Cannot reach that deck';

const escape = (text: string): string => text.replace(/[&<>"]/g, (ch) => `&#${ch.charCodeAt(0)};`);

/** A useful, self-contained dialog when the peer link cannot be opened. */
export const unreachablePage = (name: string, reason: string, portuguese = false): string => {
  const safeName = escape(name);
  const safeReason = escape(reason);
  const copy = portuguese
    ? {
        lang: 'pt-BR',
        title: `Não foi possível conectar a ${safeName}`,
        intro:
          'A conexão salva não abriu. O peer pode estar desligado, ter parado de compartilhar ou estar com outro endereço de rede.',
        details: 'Detalhes da conexão',
        retryNote: 'Esta página tentará conectar de novo automaticamente a cada 10 segundos.',
        check:
          'Confira se o outro deck está ligado e compartilhando, e se os dois aparelhos estão na mesma rede Wi-Fi ou VPN. Se o endereço mudou, adicione o endereço atual em Configurações → Aparelhos.',
        identity:
          'Se os dados do app foram apagados ou ele foi reinstalado, a identidade de segurança pode ter mudado. Pareie de novo em Configurações → Aparelhos e depois remova o registro antigo que está offline.',
        retry: 'Tentar de novo',
        back: 'Voltar para este deck',
      }
    : {
        lang: 'en',
        title: `Could not connect to ${safeName}`,
        intro:
          'The saved connection did not open. The peer may be offline, have stopped sharing, or have a new network address.',
        details: 'Connection details',
        retryNote: 'This page will try to reconnect automatically every 10 seconds.',
        check:
          'Check that the other deck is on and sharing, and that both devices are on the same Wi-Fi or VPN. If its address changed, add its current address in Settings → Devices.',
        identity:
          'If its app data was cleared or it was reinstalled, its security identity may have changed. Pair it again from Settings → Devices, then remove its old offline entry.',
        retry: 'Try again',
        back: 'Back to this deck',
      };
  return (
    `<!doctype html><html lang="${copy.lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta http-equiv="refresh" content="10">` +
    `<title>Deck</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;font:16px system-ui;background:#17100a;color:#ecdcb8;padding:18px;box-sizing:border-box">` +
    `<main role="alertdialog" aria-labelledby="title" style="width:min(440px,100%);box-sizing:border-box;background:#33231a;border:3px double #bd9650;border-radius:14px;padding:24px;box-shadow:0 14px 50px #000">` +
    `<h1 id="title" style="font-size:21px;margin:0 0 8px">${copy.title}</h1>` +
    `<p style="color:#d7c5a2;margin:8px 0">${copy.intro}</p>` +
    `<details style="margin:12px 0"><summary>${copy.details}</summary><p style="overflow-wrap:anywhere">${safeReason}</p></details>` +
    `<p style="color:#d7c5a2">${copy.retryNote}</p>` +
    `<p style="color:#d7c5a2">${copy.check}</p>` +
    `<p style="color:#d7c5a2">${copy.identity}</p>` +
    `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><button autofocus onclick="location.reload()" style="padding:10px 16px;border:1px solid #bd9650;border-radius:7px;background:#bd9650;color:#17100a;font:inherit;cursor:pointer">${copy.retry}</button><a href="/" style="padding:10px 16px;border:1px solid #80663c;border-radius:7px;color:#f0cf85;text-decoration:none">${copy.back}</a></div>` +
    `</main></body></html>`
  );
};

/**
 * A paired deck's whole app under `/peer/<id>/`: every request and WebSocket goes through the encrypted
 * link, so whatever the deck can do works on the other one with no code per feature.
 */
export async function peerProxyRoutes(app: FastifyInstance, c: Container): Promise<void> {
  const tunnel = (peer: string): Promise<Mux> => c.network.tunnel(peer) as Promise<Mux>;
  await app.register(async (scope) => {
    // Bodies stay streams: uploads cross over as they arrive, never held in memory.
    scope.removeAllContentTypeParsers();
    scope.addContentTypeParser('*', (_request, payload, done) => done(null, payload));

    scope.get(`${PEER_PATH}/:peer`, (request, reply) =>
      reply.redirect(
        `${PEER_PATH}/${encodeURIComponent((request.params as { peer: string }).peer)}/`,
      ),
    );

    const http = async (request: FastifyRequest, reply: FastifyReply) => {
      const { peer, path } = innerPath(request);
      try {
        const response = await tunnelRequest(await tunnel(peer), {
          method: request.method,
          path,
          headers: forwardHeaders(request.headers),
          body: (request.body as Readable | undefined) ?? null,
        });
        // The browser went away (or the answer is done): stop streaming from the other deck.
        reply.raw.on('close', () => response.body.destroy());
        return reply
          .code(response.status)
          .headers(responseHeaders(response.headers))
          .send(response.body);
      } catch (error) {
        const page = request.method === 'GET' && !/^\/(api|ws)(\/|$)/.test(path);
        if (page) {
          const peerName = c.network.peers().find((item) => item.id === peer)?.name ?? peer;
          return reply
            .code(502)
            .type('text/html')
            .send(
              unreachablePage(
                peerName,
                message(error),
                (request.headers['accept-language'] ?? '').toLowerCase().startsWith('pt'),
              ),
            );
        }
        return reply.code(502).send({ error: message(error) });
      }
    };
    const url = `${PEER_PATH}/:peer/*`;
    scope.route({
      method: 'GET',
      url,
      handler: http,
      wsHandler: (socket: WebSocket, request) => {
        const { peer, path } = innerPath(request);
        const local = wsPeerSocket(socket); // keeps what the browser sends while the far socket opens
        tunnel(peer)
          .then((mux) => tunnelSocket(mux, path, forwardHeaders(request.headers), local))
          .catch((error: unknown) => socket.close(CLOSE_UNREACHABLE, message(error).slice(0, 120)));
      },
    });
    scope.route({ method: ['POST', 'PUT', 'PATCH', 'DELETE'], url, handler: http }); // HEAD comes with GET
  });
}
