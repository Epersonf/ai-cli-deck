import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { DeviceActionShape, runDeviceAction } from '../agent/deviceActions.js';
import type { DeviceTools } from '../agent/deviceTools.js';
import { runAsync } from './mcpResult.js';

/** This deck and the decks paired with it, as one tool (offered only when a deck is paired). */
export function registerDeviceTool(server: McpServer, devices: DeviceTools, cwd: string): void {
  server.registerTool(
    'device',
    {
      description:
        'Act on a device: "here" (this deck) or one of the user\'s paired devices (e.g. their PC with a GPU, from the phone). ' +
        'list; run (command, cwd?, timeoutSec? <=280) runs a shell command there and returns output + exit code; ' +
        'terminals (its chat sessions and profiles); open (profile, cwd?) starts a chat session there with an agent; ' +
        'send (terminal, text) sends an attributed message to the agent there; read (terminal, lines?) returns the recent conversation; ' +
        'restart (terminal, fresh?) starts its conversation over / close (terminal); task_run (command, cwd?, name?) keeps a long job running there, task_list, task_log (id), task_stop (id); ' +
        'copy (from, to as "device:path", a bare path is here) streams a file or folder between devices; ' +
        'profiles; send_profile (profile, to, from?, chats?) copies a profile with its sign-in/API key to another device. For phone storage cleanup, inspect the granted Files path and sizes first; get approval for exact paths before deleting.',
      inputSchema: DeviceActionShape,
    },
    (input) => runAsync(async () => runDeviceAction(devices, input, cwd)),
  );
}
