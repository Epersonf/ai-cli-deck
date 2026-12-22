/** What one chat's agent processes use right now. CPU is a share of the whole machine. */
export interface ChatUsage {
  chatId: string;
  memoryMiB: number;
  cpuPercent: number;
  processes: number;
}
