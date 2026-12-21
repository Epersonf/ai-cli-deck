import { useT } from '../../shared/i18n/store';
import type { ToolEntry } from './toolEntry';

export function ToolRow({ tool }: { tool: ToolEntry }) {
  const t = useT();
  const progress = tool.progress;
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
      {progress && (
        <div className="install-progress" role="status">
          <div className="install-progress-head">
            <span>{progress.label}</span>
            <span>{progress.percent}%</span>
          </div>
          <div
            className={progress.failed ? 'install-bar failed' : 'install-bar'}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress.percent}
          >
            <div style={{ width: `${progress.percent}%` }} />
          </div>
          {progress.lines.length > 0 && (
            <details open={progress.failed}>
              <summary>{t('agentTools.progress.log')}</summary>
              <pre className="install-log">{progress.lines.join('\n')}</pre>
            </details>
          )}
        </div>
      )}
    </li>
  );
}
