import { useRoutines } from './routinesStore';
import { RoutinesDialog } from './RoutinesDialog';

/** Mounts the routine screen only while open so polling stops when the user closes it. */
export function RoutinesHost() {
  return useRoutines((state) => state.open) ? <RoutinesDialog /> : null;
}
