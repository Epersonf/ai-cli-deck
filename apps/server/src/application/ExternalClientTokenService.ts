import { createHash, randomBytes } from 'node:crypto';

export interface ExternalClientTokenStore {
  load(): Promise<string | null>;
  save(hash: string): Promise<void>;
  delete(): Promise<void>;
}

/** Rotates and revokes the dedicated AI client bearer token; only its digest is persisted. */
export class ExternalClientTokenService {
  private tokenHash: string | null = null;

  constructor(private readonly store: ExternalClientTokenStore) {}

  get hash(): string | null {
    return this.tokenHash;
  }

  async restore(): Promise<void> {
    this.tokenHash = await this.store.load();
  }

  async rotate(): Promise<string> {
    const token = randomBytes(32).toString('hex');
    const hash = createHash('sha256').update(token).digest('hex');
    await this.store.save(hash);
    this.tokenHash = hash;
    return token;
  }

  async revoke(): Promise<void> {
    await this.store.delete();
    this.tokenHash = null;
  }
}
