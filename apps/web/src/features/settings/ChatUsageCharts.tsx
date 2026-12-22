import { useEffect, useState } from 'react';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import { Shimmer } from '../../shared/ui/Shimmer';
import { Sparkline } from '../../shared/ui/Sparkline';

type Usage = Awaited<ReturnType<typeof api.chatUsage>>['chats'];

/** Live RAM and CPU of every chat that is running something, refreshed every few seconds, with a chart each. */
export function ChatUsageCharts() {
  const t = useT();
  const [chats, setChats] = useState<Usage | null>(null);
  useEffect(() => {
    let alive = true;
    const load = () => void api.chatUsage().then((value) => alive && setChats(value.chats)).catch(() => undefined);
    load();
    const timer = window.setInterval(load, 3_000);
    return () => { alive = false; window.clearInterval(timer); };
  }, []);
  return (
    <section data-testid="chat-usage">
      <h4>{t('ov.usageTitle')}</h4>
      {chats === null ? <Shimmer name="usage" /> : chats.length === 0 ? <p className="hint">{t('ov.usageNone')}</p> : (
        <ul>
          {chats.map((chat) => (
            <li key={chat.chatId} className="hint" data-testid="chat-usage-row">
              <div>{t('ov.usageRow', { chat: chat.chatId.slice(0, 8), mem: Math.round(chat.memoryMiB), cpu: chat.cpuPercent.toFixed(1) })}</div>
              <div>{t('ov.chartRam')} <Sparkline values={chat.history.map((point) => point.memoryMiB)} max={Math.max(64, ...chat.history.map((point) => point.memoryMiB)) * 1.2} label={`${t('ov.chartRam')} ${chat.chatId}`} /></div>
              <div>{t('ov.chartCpu')} <Sparkline values={chat.history.map((point) => point.cpuPercent)} max={100} label={`${t('ov.chartCpu')} ${chat.chatId}`} /></div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
