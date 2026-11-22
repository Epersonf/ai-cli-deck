import { describe, expect, it } from 'vitest';
import { run } from './codexTestKit.js';

describe('Codex generated images', () => {
  it('maps an image extension into a persistent image event', () => {
    const { events } = run([
      JSON.stringify({
        type: 'item.completed',
        item: {
          id: 'img-1',
          type: 'Extension',
          kind: 'image_gen.generation',
          result: 'data:image/webp;base64,YWJj',
        },
      }),
    ]);
    expect(events).toEqual([
      {
        t: 'image',
        id: 'img-1',
        mediaType: 'image/webp',
        data: 'YWJj',
        name: 'generated-image.webp',
      },
    ]);
  });

  it('accepts the raw PNG base64 shape emitted by Codex 0.167', () => {
    const { events } = run([
      JSON.stringify({
        type: 'item.completed',
        item: { id: 'img-2', type: 'image_generation', result: 'iVBORw0KGgo=' },
      }),
    ]);
    expect(events[0]).toMatchObject({
      t: 'image',
      mediaType: 'image/png',
      data: 'iVBORw0KGgo=',
      name: 'generated-image.png',
    });
  });
});
