import { GENERAL_CHAT_ID } from '@deck/shared';
import type { MessageKey } from '../../shared/i18n/en';

/** The general group goes by the app's language; the others keep the title they were given. */
export const groupTitle = (
  chat: { id: string; title: string } | undefined,
  t: (key: MessageKey) => string,
): string => {
  if (chat === undefined) return t('integration.title');
  return chat.id === GENERAL_CHAT_ID ? t('integration.general') : chat.title;
};
