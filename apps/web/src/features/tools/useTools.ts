import type { ToolEntry } from './toolEntry';
import { useChatTools } from './useChatTools';
import { useRtkTool } from './useRtkTool';

/** Every optional tool of the deck, in the order listed. Add new ones here. */
export function useTools(): ToolEntry[] {
  const rtk = useRtkTool();
  const chat = useChatTools();
  return [rtk, ...chat];
}
