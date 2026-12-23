/** A pairing request that cannot be taken now: one is already waiting for that node (409), too many (429) or a wrong code (403). */
export class AskRefused extends Error {
  constructor(readonly status: 403 | 409 | 429, message: string) {
    super(message);
  }
}
