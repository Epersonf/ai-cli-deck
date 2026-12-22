import { OVERLOAD_LIMITS as L } from './overloadLimits.js';

const between = (min: number, max: number, unit = ''): string => `deve ficar entre ${min} e ${max}${unit}`;

/** Every text of the overload protection the person reads (queue reasons, limit reasons, refused values), in Portuguese. */
export const OVERLOAD_MESSAGES = {
  hot: 'A temperatura do aparelho chegou ao limite',
  cpuSaturated: 'A CPU do sistema está saturada',
  lowMemory: 'A memória disponível está abaixo do orçamento por chat',
  newTurnsQueued: (cause: string): string => `${cause}; novos turnos ficam na fila.`,
  limitedTo: (slots: number, configured: number, cause: string): string => `Rodando ${slots} de ${configured} configurados ao mesmo tempo: ${cause}.`,
  memoryFits: (fits: number, reserve: number, perChat: number): string => `a memória livre só comporta ${fits} chat(s) (reserva de ${reserve} MiB, ${perChat} MiB por chat)`,
  waitingForSlot: (limit: number): string => `Aguardando uma vaga de concorrência (limite ${limit}).`,
  chatAboveGeneral: 'Os limites do chat não podem passar do limite geral',
  invalidChatId: 'Identificador de chat inválido',
  maxChats: `O máximo de chats simultâneos ${between(1, L.maxChats)}`,
  temperature: `O limite de temperatura ${between(L.temperatureC.min, L.temperatureC.max, ' °C')}`,
  memoryReserve: `A reserva de memória ${between(L.memoryReserveMiB.min, L.memoryReserveMiB.max, ' MiB')}`,
  memoryPerChat: `O orçamento de memória por chat ${between(L.memoryPerChatMiB.min, L.memoryPerChatMiB.max, ' MiB')}`,
  chatMemoryLimit: `O limite de RAM do chat ${between(L.chatMemoryLimitMiB.min, L.chatMemoryLimitMiB.max, ' MiB')}`,
  chatCpuLimit: `O limite de CPU do chat ${between(L.chatCpuPercent.min, L.chatCpuPercent.max, '%')}`,
  cpuPause: `O limite para pausar a CPU ${between(L.cpuPausePercent.min, L.cpuPausePercent.max, '%')}`,
  algorithm: (allowed: string): string => `O escalonador deve ser um destes: ${allowed}`,
  granularity: (allowed: string): string => `A unidade do round-robin deve ser uma destas: ${allowed}`,
  chatTurns: `O limite de turnos simultâneos do chat ${between(1, L.maxChats)}`,
  chatTemperature: `O limite de temperatura do chat ${between(L.temperatureC.min, L.temperatureC.max, ' °C')}`,
  chatMemoryBudget: `O orçamento de memória do chat ${between(L.memoryPerChatMiB.min, L.memoryPerChatMiB.max, ' MiB')}`,
} as const;
