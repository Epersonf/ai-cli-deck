import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';
import { chmod, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

export class McpOAuthCipher {
  private constructor(private readonly key: Buffer) {}

  static async open(keyPath: string): Promise<McpOAuthCipher> {
    await mkdir(dirname(keyPath), { recursive: true });
    let key: Buffer;
    try {
      key = await readFile(keyPath);
    } catch {
      key = randomBytes(32);
      await writeFile(keyPath, key, { flag: 'wx', mode: 0o600 }).catch(async () => {
        key = await readFile(keyPath);
      });
    }
    if (key.length !== 32) throw new Error('Invalid MCP OAuth encryption key');
    await chmod(keyPath, 0o600);
    return new McpOAuthCipher(key);
  }

  seal(value: string): { value: Buffer; iv: Buffer; tag: Buffer } {
    const iv = randomBytes(12);
    const cipher = createCipheriv('aes-256-gcm', this.key, iv);
    const encrypted = Buffer.concat([cipher.update(value, 'utf8'), cipher.final()]);
    return { value: encrypted, iv, tag: cipher.getAuthTag() };
  }

  openValue(value: Buffer, iv: Buffer, tag: Buffer): string {
    const decipher = createDecipheriv('aes-256-gcm', this.key, iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(value), decipher.final()]).toString('utf8');
  }
}
