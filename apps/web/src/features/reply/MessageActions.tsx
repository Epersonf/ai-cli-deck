import { useState, type ReactNode } from 'react';
import { useT } from '../../shared/i18n/store';
import { toast } from '../../shared/ui/toast';
import { copyText } from '../settings/templateFile';
import { PointMenu } from './PointMenu';
import { useLongPress } from './useLongPress';
import { useReply } from './replyStore';

interface Props {
  chatId: string;
  id: string;
  /** Who wrote the message, as a reply names them. */
  author: string;
  text: string;
  children: ReactNode;
}

/** Holding a message offers what can be done with it. */
export function MessageActions({ chatId, id, author, text, children }: Props) {
  const t = useT();
  const [at, setAt] = useState<{ x: number; y: number } | null>(null);
  const press = useLongPress((x, y) => setAt({ x, y }));
  const copy = (): void => void copyText(text).then(() => toast(t('files.copied'))).catch(() => undefined);
  return (
    <>
      <div className="message-target" {...press}>
        {children}
      </div>
      {at && (
        <PointMenu
          at={at}
          onClose={() => setAt(null)}
          items={[
            { label: t('reply.reply'), onSelect: () => useReply.getState().start(chatId, id, author, text) },
            { label: t('reply.copy'), onSelect: copy },
          ]}
        />
      )}
    </>
  );
}
