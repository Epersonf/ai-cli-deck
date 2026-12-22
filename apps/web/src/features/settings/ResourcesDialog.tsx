import { useT } from '../../shared/i18n/store';
import { ModalTitle } from '../../shared/ui/ModalTitle';
import { ResourceMonitor } from './ResourceMonitor';

export function ResourcesDialog({ onClose }: { onClose(): void }) {
  const t = useT();
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <ModalTitle title={t('ov.title')} onClose={onClose} />
        <section className="setting">
          <ResourceMonitor />
        </section>
      </div>
    </div>
  );
}
