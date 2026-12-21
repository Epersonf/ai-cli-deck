import type { InstallProgress } from '@deck/shared';

type Step = InstallProgress['step'];
export interface PlannedStep {
  step: Step;
  /** Share of the whole bar this step takes. */
  weight: number;
}

const KEEP_LINES = 40;
const PERCENT = /(?<![\d.])(\d{1,3})(?:\.\d+)?\s?%/;

/** Follows one tool install: which step runs, how far along the bar is and the last lines of output. */
export class InstallProgressTracker {
  private current: InstallProgress | undefined;
  private plan: PlannedStep[] = [];
  private index = 0;
  private within = 0;

  snapshot(): InstallProgress | undefined {
    return this.current ? { ...this.current, lines: [...this.current.lines] } : undefined;
  }

  start(plan: PlannedStep[]): void {
    this.plan = plan;
    this.index = 0;
    this.within = 0;
    this.current = { state: 'running', percent: 0, step: plan[0]?.step ?? 'venv', lines: [] };
  }

  begin(index: number): void {
    if (!this.current) return;
    this.index = index;
    this.within = 0;
    this.current.step = this.plan[index]?.step ?? this.current.step;
    this.refresh();
  }

  /** A line of output; a "45%" in it moves the bar inside the current step (never backwards). */
  line(text: string): void {
    if (!this.current) return;
    this.current.lines.push(text.slice(0, 300));
    if (this.current.lines.length > KEEP_LINES) this.current.lines.splice(0, this.current.lines.length - KEEP_LINES);
    const found = PERCENT.exec(text);
    if (found) this.within = Math.max(this.within, Math.min(100, Number(found[1])) / 100);
    this.refresh();
  }

  done(): void {
    if (this.current) this.current = { ...this.current, state: 'done', percent: 100 };
  }

  fail(): void {
    if (this.current) this.current = { ...this.current, state: 'error' };
  }

  private refresh(): void {
    if (!this.current) return;
    const total = this.plan.reduce((sum, item) => sum + item.weight, 0) || 1;
    const before = this.plan.slice(0, this.index).reduce((sum, item) => sum + item.weight, 0);
    const here = (this.plan[this.index]?.weight ?? 0) * this.within;
    // 99 until it really finishes: the last step is only done when its command exits.
    this.current.percent = Math.min(99, Math.round(((before + here) / total) * 100));
  }
}
