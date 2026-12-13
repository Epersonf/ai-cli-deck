import { parentPort } from 'electron/utility';
import { startServer } from '../../server/src/main.js';

const server = await startServer();
parentPort?.on('message', (event) => {
  if (event.data === 'stop') void server.close().finally(() => process.exit(0));
});
