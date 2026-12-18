import type { ChatEvent } from '@deck/shared';
import { describe, expect, it } from 'vitest';
import { withoutImageData } from './chatImage.js';

describe('withoutImageData', () => {
  it('removes image bytes from chat event payloads and keeps text events', () => {
    const events: ChatEvent[] = [
      { t: 'image', id: 'image-1', mediaType: 'image/png', data: 'large-base64', name: 'chart.png' },
      { t: 'text', id: 'text-1', text: 'A short answer' },
    ];
    expect(withoutImageData(events)).toEqual([
      { ...events[0], data: '' },
      events[1],
    ]);
  });
});
