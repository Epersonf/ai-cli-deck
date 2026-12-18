import { parse, stringify } from 'yaml';
import { z } from 'zod';
import {
  MemoryEntrySchema,
  MemoryFolderSchema,
  type MemoryEntry,
  type MemoryFolder,
} from '@deck/shared';

interface NoteHeader extends Omit<MemoryEntry, 'body'> {
  part: number;
}
const NoteHeaderSchema = MemoryEntrySchema.omit({ body: true }).extend({
  part: z.number().int().nonnegative(),
});

/** Encodes metadata as YAML frontmatter and keeps every physical note file below 150 lines. */
export class MemoryMarkdownCodec {
  private readonly partLines = 120;

  noteFiles(entry: MemoryEntry): Array<{ name: string; text: string }> {
    const lines = entry.body.split('\n');
    const count = Math.max(1, Math.ceil(lines.length / this.partLines));
    const { body: _body, ...metadata } = entry;
    return Array.from({ length: count }, (_, part) => {
      const header: NoteHeader = { ...metadata, part };
      const body = lines.slice(part * this.partLines, (part + 1) * this.partLines).join('\n');
      const name =
        count === 1 ? `${entry.id}.md` : `${entry.id}.part-${String(part).padStart(3, '0')}.md`;
      return { name, text: this.document(header, body) };
    });
  }

  folderFile(folder: MemoryFolder): { name: string; text: string } {
    return { name: `${folder.id}.md`, text: this.document({ kind: 'folder', ...folder }, '') };
  }

  note(text: string): { header: NoteHeader; body: string } | null {
    const document = this.read(text);
    if (!document || typeof document.header !== 'object' || document.header === null) return null;
    const header = NoteHeaderSchema.safeParse(document.header);
    return header.success ? { header: header.data, body: document.body } : null;
  }

  entry(header: object, body: string): MemoryEntry | null {
    const parsed = MemoryEntrySchema.safeParse({ ...header, body });
    return parsed.success ? parsed.data : null;
  }

  folder(text: string): MemoryFolder | null {
    const document = this.read(text);
    const parsed = MemoryFolderSchema.safeParse(document?.header);
    return parsed.success ? parsed.data : null;
  }

  private document(header: object, body: string): string {
    return `---\n${stringify(header)}---\n${body}`;
  }

  private read(text: string): { header: unknown; body: string } | null {
    if (!text.startsWith('---\n')) return null;
    const end = text.indexOf('\n---\n', 4);
    if (end < 0) return null;
    try {
      return { header: parse(text.slice(4, end)), body: text.slice(end + 5) };
    } catch {
      return null;
    }
  }
}
