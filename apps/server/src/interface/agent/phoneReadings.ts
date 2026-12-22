/** Read-only phone readings available to external clients and chats. */
export const PHONE_READINGS = ['memory', 'storage', 'sensors', 'network'] as const;

export type PhoneReading = (typeof PHONE_READINGS)[number];
