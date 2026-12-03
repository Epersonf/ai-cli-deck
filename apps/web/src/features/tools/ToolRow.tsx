import type { ToolEntry } from './toolEntry';

export function ToolRow({ tool }: { tool: ToolEntry }) {
  return (
    <li className="setting" data-tool={tool.id}>
      <label className="check-row">
        <input
          type="checkbox"
          checked={tool.enabled}
          disabled={tool.disabled}
          onChange={(event) => tool.toggle(event.target.checked)}
        />
        <span>{tool.name}</span>
      </label>
      <p className="hint">{tool.description}</p>
      {tool.notes.map((note) => (
        <p
          key={note.text}
          className={note.kind === 'error' ? 'hint error' : 'hint'}
          role={note.kind === 'status' ? 'status' : undefined}
        >
          {note.text}
        </p>
      ))}
    </li>
  );
}
