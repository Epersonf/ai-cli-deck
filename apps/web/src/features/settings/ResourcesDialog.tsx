import { ModalTitle } from '../../shared/ui/ModalTitle';
import { ResourceMonitor } from './ResourceMonitor';

export function ResourcesDialog({ onClose }: { onClose(): void }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title="Overload protection" onClose={onClose} />
        <section className="setting">
          <ResourceMonitor />
        </section>
      </div>
    </div>
  );
}
