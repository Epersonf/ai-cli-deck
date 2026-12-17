import { describe, expect, it } from 'vitest';
import { fold, matchesQuery } from './chatSearch';

describe('chatSearch', () => {
  it('folds accents and case', () => expect(fold('Reunião ÁGIL')).toBe('reuniao agil'));

  it('matches without accent or capital letters', () => {
    expect(matchesQuery(['Reunião de Planejamento'], 'reuniao PLANEJAMENTO')).toBe(true);
  });

  it('needs every word, in any order and in any field', () => {
    expect(matchesQuery(['Deploy', '/work/api'], 'api deploy')).toBe(true);
    expect(matchesQuery(['Deploy', '/work/api'], 'deploy web')).toBe(false);
  });

  it('matches everything for an empty query', () => expect(matchesQuery(['x'], '  ')).toBe(true));
});
