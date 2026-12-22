import { describe, expect, it } from 'vitest';
import { ThermalExecutionGate } from '../ThermalExecutionGate.js';

const GIB = 1024 ** 3;
const gateWith = (free: number): ThermalExecutionGate => new ThermalExecutionGate(3, null, undefined, () => free);

describe('overload texts reach the person in Portuguese', () => {
  it('explains a queue that waits for a slot', async () => {
    const gate = gateWith(32 * GIB);
    await gate.setSettings({ maxConcurrentChats: 1 }, 'deck-ui');
    const first = await gate.acquire(undefined, 'a');
    void gate.acquire(undefined, 'b');
    expect(gate.snapshot().queueReason).toBe('Aguardando uma vaga de concorrência (limite 1).');
    first();
  });
  it('explains why fewer chats run than configured, for heat, CPU and memory', () => {
    const hot = gateWith(32 * GIB);
    hot.observeTemperature(60);
    expect(hot.snapshot().limitReason).toBe('Rodando 0 de 3 configurados ao mesmo tempo: a temperatura do aparelho chegou ao limite.');
    expect(hot.snapshot().reason).toBe('A temperatura do aparelho chegou ao limite; novos turnos ficam na fila.');
    const low = gateWith(1.2 * GIB);
    expect(low.snapshot().limitReason).toBe('Rodando 0 de 3 configurados ao mesmo tempo: a memória livre só comporta 0 chat(s) (reserva de 900 MiB, 600 MiB por chat).');
    expect(low.snapshot().reason).toBe('A memória disponível está abaixo do orçamento por chat; novos turnos ficam na fila.');
  });
  it('refuses a value out of range with a Portuguese reason', async () => {
    const gate = gateWith(32 * GIB);
    await expect(gate.setSettings({ cpuPausePercent: 10 }, 'deck-ui')).rejects.toThrow('O limite para pausar a CPU deve ficar entre 50 e 95%');
    await expect(gate.setChatSettings('a', { cpuLimitPercent: 1 }, 'deck-ui')).rejects.toThrow('O limite de CPU do chat deve ficar entre 5 e 100%');
    await expect(gate.setSettings({ chatCpuLimitPercent: 50 }, 'deck-ui')).resolves.toBeDefined();
    await expect(gate.setChatSettings('a', { cpuLimitPercent: 90 }, 'deck-ui')).rejects.toThrow('Os limites do chat não podem passar do limite geral');
  });
});
