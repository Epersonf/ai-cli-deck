import { describe, expect, it } from 'vitest';
import { connectionView } from './connectionView';

const base = { enabled: true, state: 'ready', url: 'https://deck.ts.net' };

describe('connectionView', () => {
  it('is connected when ready with a link', () => expect(connectionView(base, null)).toBe('connected'));
  it('a delayed check never hides a confirmed link', () => {
    expect(connectionView({ ...base, state: 'starting', stage: 'status-check-delayed' }, null)).toBe('connected');
    expect(connectionView({ enabled: true, state: 'starting', url: null, stage: 'helper-restarting' }, 'https://deck.ts.net')).toBe('connected');
  });
  it('is connecting while approval or startup is pending and no link exists', () => {
    expect(connectionView({ enabled: true, state: 'starting', url: null }, null)).toBe('connecting');
  });
  it('is connecting until the first status arrives', () => expect(connectionView(null, null)).toBe('connecting'));
  it('is disconnected when off, unavailable or unknown', () => {
    expect(connectionView({ ...base, enabled: false, state: 'disabled' }, null)).toBe('disconnected');
    expect(connectionView({ enabled: true, state: 'unavailable', url: null }, null)).toBe('disconnected');
  });
});
