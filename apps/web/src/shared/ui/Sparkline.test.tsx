// @vitest-environment jsdom
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Sparkline } from './Sparkline';

describe('Sparkline', () => {
  it('draws one point per reading, scaled to the maximum', () => {
    const html = renderToStaticMarkup(<Sparkline values={[0, 50, 100]} max={100} label="RAM" width={100} height={10} />);
    expect(html).toContain('points="0.0,10.0 50.0,5.0 100.0,0.0"');
    expect(html).toContain('aria-label="RAM"');
  });
});
