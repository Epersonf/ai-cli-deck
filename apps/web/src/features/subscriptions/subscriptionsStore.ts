import type { SubscriptionView } from '@deck/shared';
import { create } from 'zustand';
import { subscriptionApi } from '../../shared/api/subscriptionApi';
import { reportFailure } from '../sessions/reportFailure';

interface SubscriptionsState {
  open: boolean;
  items: SubscriptionView[];
  show(): void;
  close(): void;
  refresh(): Promise<void>;
  remove(id: string): Promise<void>;
}

export const useSubscriptions = create<SubscriptionsState>()((set, get) => ({
  open: false,
  items: [],
  show() {
    set({ open: true });
    void get().refresh().catch(reportFailure);
  },
  close: () => set({ open: false }),
  async refresh() {
    set({ items: (await subscriptionApi.list()).subscriptions });
  },
  async remove(id) {
    await subscriptionApi.remove(id);
    await get().refresh();
  },
}));
