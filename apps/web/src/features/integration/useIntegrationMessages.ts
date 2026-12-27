import type { IntegrationMessage } from '@deck/shared';
import { useRef, useState } from 'react';
import { integrationApi } from '../../shared/api/integrationApi';
import { usePolling } from '../../shared/ui/usePolling';
import { useIntegration } from './integrationStore';

/** The messages of one integration chat, asking only for the new ones while it is on screen. */
export function useIntegrationMessages(chatId: string) {
  const [messages, setMessages] = useState<IntegrationMessage[]>([]);
  const [members, setMembers] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  const after = useRef(0);
  const load = async (): Promise<void> => {
    let more = true;
    while (more) {
      const page = await integrationApi.messages(chatId, after.current);
      // A slower, older request must not repeat what a newer one already added.
      const fresh = page.events.filter((message) => message.position >= after.current);
      after.current = Math.max(after.current, page.nextAfter);
      if (fresh.length > 0) setMessages((known) => [...known, ...fresh]);
      setMembers(page.members);
      more = page.hasMore;
    }
    setLoaded(true);
  };
  // The title and the archived state come from the list.
  usePolling(() => useIntegration.getState().refresh(), 15000);
  usePolling(load, 5000);
  return { messages, members, loaded, load };
}
