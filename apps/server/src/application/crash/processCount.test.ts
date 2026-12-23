import { describe, expect, it } from 'vitest';
import { processCount } from './processCount.js';

describe('processCount', () => {
  it('counts the processes of the machine, this one included', () => {
    expect(processCount('/proc')).toBeGreaterThanOrEqual(1);
  });

  it('is null where there is no process list', () => {
    expect(processCount('/no/such/proc')).toBeNull();
  });
});
