import type { McpServerView } from '@deck/shared';

/** Exactly what would be added: name, transport, address or command, and which secrets it carries. */
export function McpApproval({ server }: { server: McpServerView }) {
  return (
    <p className="hint">
      <strong>{server.name}</strong> ({server.type}) <code>{server.target}</code>
      {server.secrets.length > 0 && ` [${server.secrets.join(', ')}]`}
    </p>
  );
}
