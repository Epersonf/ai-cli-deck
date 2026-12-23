import { afterEach, describe, expect, it } from 'vitest';
import { useToast } from '../../shared/ui/toast';
import { reportFailure } from './reportFailure';

afterEach(() => useToast.setState({ text: null }));

describe('reportFailure', () => {
  it('shows the reason of a failed action instead of swallowing it', () => {
    reportFailure(new Error('Request timed out'));
    expect(useToast.getState().text).toBe('Request timed out');
  });

  it('shows a generic text when the failure has no message', () => {
    reportFailure('boom');
    expect(useToast.getState().text).toBe('Failed');
  });
});
