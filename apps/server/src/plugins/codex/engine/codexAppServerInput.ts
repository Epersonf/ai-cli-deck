import type { UserInput } from '../../../domain/agent.js';
import type { Json } from './codexJson.js';

/** App-server accepts inline data URLs, so attachments stay in memory and need no temp-file cleanup. */
export function codexAppServerInput(input: UserInput): Json[] {
  const values: Json[] = [{ type: 'text', text: input.text }];
  for (const image of input.images) {
    if (!/^image\/[a-zA-Z0-9.+-]+$/.test(image.mediaType))
      throw new Error(`Codex app-server cannot attach ${image.mediaType} files yet`);
    values.push({
      type: 'image',
      url: `data:${image.mediaType};base64,${image.data}`,
      detail: 'auto',
    });
  }
  return values;
}
