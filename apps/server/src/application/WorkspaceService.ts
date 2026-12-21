import type { FileContent, FileEntry, GitStatus, Session } from '@deck/shared';
import { notFound } from '../domain/errors.js';
import { resolveBrowse } from '../infrastructure/fs/pathGuard.js';
import type { FilesPort, GitPort } from '../domain/ports.js';
import type { SystemPort } from '../domain/ports.js';
import { recoverDirectory } from './recoverDirectory.js';
import { filterEntries } from './filterEntries.js';

const IGNORED = new Set(['.git', 'node_modules']);
export const MAX_FILE_BYTES = 512 * 1024;

export interface TreeOptions {
  /** Include dotfiles and dotfolders. */
  hidden: boolean;
  /** Include what git ignores (and node_modules, .git). */
  ignored: boolean;
}

export interface WorkspaceDeps {
  sessions: { get(id: string): Session | undefined };
  setCwd?(id: string, path: string): Promise<Session>;
  system?: SystemPort;
  files: FilesPort;
  git: GitPort;
}

/** A session's working directory: browsing, reading and deleting files. */
export class WorkspaceService {
  constructor(private readonly deps: WorkspaceDeps) {}

  async tree(sessionId: string, relative: string, options: TreeOptions): Promise<FileEntry[]> {
    const root = await this.recoverRoot(sessionId);
    const entries = filterEntries(await this.deps.files.list(root, relative), options.hidden);
    const ignored = await this.deps.git.ignoredPaths(
      root,
      entries.map((e) => e.path),
    );
    const marked = entries.map((e) => ({
      ...e,
      ignored: ignored.has(e.path) || IGNORED.has(e.name),
    }));
    return options.ignored ? marked : marked.filter((e) => !e.ignored);
  }

  read(sessionId: string, relative: string): Promise<FileContent> {
    return this.deps.files.read(this.root(sessionId), relative, MAX_FILE_BYTES);
  }

  size(sessionId: string, relative: string): Promise<number> {
    return this.deps.files.size(this.root(sessionId), relative);
  }

  /** Project files matching what the person typed after `@`. */
  find(sessionId: string, query: string, limit = 20): Promise<string[]> {
    return this.deps.files.find(this.root(sessionId), query, limit);
  }

  /** Absolute path of a folder inside the session folder, for zipping. */
  async resolveDir(sessionId: string, relative: string): Promise<string> {
    return resolveBrowse(this.root(sessionId), relative);
  }

  resolveFile(sessionId: string, relative: string): Promise<{ path: string; size: number }> {
    return this.deps.files.resolveFile(this.root(sessionId), relative);
  }

  remove(sessionId: string, relative: string): Promise<void> {
    return this.deps.files.remove(this.root(sessionId), relative);
  }

  gitStatus(sessionId: string): Promise<GitStatus> {
    return this.deps.git.status(this.root(sessionId));
  }

  private root(sessionId: string): string {
    const session = this.deps.sessions.get(sessionId);
    if (!session) throw notFound(`Session ${sessionId}`);
    return session.cwd;
  }

  private async recoverRoot(sessionId: string): Promise<string> {
    const root = this.root(sessionId);
    if (!this.deps.system || !this.deps.setCwd || (await this.deps.system.isDirectory(root)))
      return root;

    const recovered = await recoverDirectory(root, this.deps.system);
    await this.deps.setCwd(sessionId, recovered);
    return recovered;
  }
}
