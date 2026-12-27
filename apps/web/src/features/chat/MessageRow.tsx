import { stripAuth } from '../signin/authError';
import { memo } from 'react';
import { useT } from '../../shared/i18n/store';
import type { Block } from './blocks';
import { Markdown } from './Markdown';
import { ImageCard } from './ImageCard';
import { PermissionCard } from './PermissionCard';
import { QuestionCard } from './QuestionCard';
import { ToolCard } from './ToolCard';
import { UserMessage } from './UserMessage';
import { messageTime } from './messageTime';
import { MessageActions } from '../reply/MessageActions';

const seconds = (ms: number): string =>
  ms < 10_000 ? `${(ms / 1000).toFixed(1)}s` : `${Math.round(ms / 1000)}s`;

interface Props {
  block: Block;
  sessionId: string;
  busy: boolean;
  openToolId: string | null;
  toggleTool(id: string): void;
}

/** One row of the conversation. */
export const MessageRow = memo(function MessageRow({
  block,
  sessionId,
  busy,
  openToolId,
  toggleTool,
}: Props) {
  const t = useT();
  switch (block.kind) {
    case 'user':
      return (
        <MessageActions chatId={sessionId} id={block.id} author={block.origin?.name ?? t('reply.user')} text={block.text}>
        <UserMessage
          sessionId={sessionId}
          id={block.id}
          text={block.text}
          attachments={block.attachments}
          at={block.at ?? ''}
          {...(block.origin ? { origin: block.origin } : {})}
          busy={busy}
          pending={block.pending ?? false}
          failed={block.failed ?? false}
          {...(block.retryMessage ? { retryMessage: block.retryMessage } : {})}
        />
        </MessageActions>
      );
    case 'text':
      return (
        <MessageActions chatId={sessionId} id={block.id} author={t('reply.assistant')} text={block.text}>
        <div className={`msg assistant${block.streaming ? ' streaming' : ''}`}>
          <Markdown text={block.text} />
          {block.at && messageTime(block.at) && (
            <time className="message-time" dateTime={block.at}>
              {messageTime(block.at)}
            </time>
          )}
        </div>
        </MessageActions>
      );
    case 'thinking':
      return (
        <details className="msg thinking" open={openToolId === block.id}>
          <summary
            onClick={(event) => {
              event.preventDefault();
              toggleTool(block.id);
            }}
          >
            {block.streaming ? t('chat.thinkingNow') : t('chat.thinking')}
          </summary>
          <p>{block.text}</p>
        </details>
      );
    case 'image':
      return (
        <div className="msg assistant image-message">
          <ImageCard
            sessionId={sessionId}
            imageId={block.sourceId}
            mediaType={block.mediaType}
            data={block.data}
            name={block.name}
          />
          {block.at && messageTime(block.at) && (
            <time className="message-time" dateTime={block.at}>
              {messageTime(block.at)}
            </time>
          )}
        </div>
      );
    case 'tool':
      return (
        <ToolCard
          block={block}
          open={openToolId === block.id}
          onToggle={() => toggleTool(block.id)}
        />
      );
    case 'permission':
      return block.tool === 'AskUserQuestion' ? (
        <QuestionCard block={block} sessionId={sessionId} />
      ) : (
        <PermissionCard block={block} sessionId={sessionId} />
      );
    case 'notice':
      return <p className={`notice-row ${block.level}`}>{block.text}</p>;
    case 'turn': {
      const parts = [
        block.durationMs === null ? '' : seconds(block.durationMs),
        block.costUsd === null ? '' : `$${block.costUsd.toFixed(block.costUsd < 0.1 ? 4 : 2)}`,
      ].filter(Boolean);
      return (
        <div className="turn-end">
          {block.error !== null && <p className="notice error">{stripAuth(block.error)}</p>}
          {parts.length > 0 && <small>{parts.join(' · ')}</small>}
        </div>
      );
    }
  }
});
