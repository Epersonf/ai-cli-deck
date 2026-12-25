import { describe, expect, it } from 'vitest';
import { parseAntigravityUsage } from './antigravityLimits.js';

const answer = `### Session
- Context: 0 / 1048576 tokens (0%)

### Quota
- **Gemini Models**
  - Weekly Limit Remaining: 55% (resets 2027-01-01 20:42 UTC)
- **Other Models**
  - 5-hour Limit Remaining: 100%
`;

describe('parseAntigravityUsage', () => {
  it('turns what remains into used windows with their reset', () => {
    expect(parseAntigravityUsage(answer)).toEqual([
      {
        key: 'seven_day',
        label: 'Weekly limit',
        used: expect.closeTo(0.45),
        resetsAt: '2027-01-01T20:42:00.000Z',
      },
      {
        key: 'other_models_five_hour',
        label: 'Other Models: 5-hour limit',
        used: 0,
        resetsAt: null,
      },
    ]);
  });

  it('finds nothing in an answer without quota', () => {
    expect(parseAntigravityUsage('Unknown command')).toEqual([]);
  });
});
