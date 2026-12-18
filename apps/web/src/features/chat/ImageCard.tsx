import { useEffect, useRef, useState } from 'react';
import { api } from '../../shared/api/endpoints';
import { useT } from '../../shared/i18n/store';
import { DownloadIcon } from '../../shared/ui/GlyphIcons';

interface AndroidBridge {
  saveBase64(name: string, mediaType: string, data: string): void;
}

interface Props {
  sessionId: string;
  imageId: string;
  mediaType: string;
  data: string;
  name: string;
}

export function downloadImage(name: string, mediaType: string, data: string): void {
  const bridge = (window as { DeckAndroid?: AndroidBridge }).DeckAndroid;
  if (bridge) return bridge.saveBase64(name, mediaType, data);
  const bytes = Uint8Array.from(atob(data), (char) => char.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], { type: mediaType }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** An image made by the assistant, with a download owned by the viewing device. */
export function ImageCard({ sessionId, imageId, mediaType, data: initialData, name }: Props) {
  const t = useT();
  const [expanded, setExpanded] = useState(false);
  const host = useRef<HTMLElement>(null);
  const [data, setData] = useState(initialData);
  useEffect(() => {
    if (data !== '') return;
    const node = host.current;
    if (!node) return;
    let active = true;
    const load = (): void => {
      void api.chatImage(sessionId, imageId).then((image) => {
        if (active) setData(image.data);
      }).catch(() => undefined);
    };
    if (!('IntersectionObserver' in window)) {
      load();
      return () => { active = false; };
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      load();
    }, { rootMargin: '500px' });
    observer.observe(node);
    return () => { active = false; observer.disconnect(); };
  }, [data, imageId, sessionId]);
  const src = data === '' ? null : `data:${mediaType};base64,${data}`;
  return (
    <figure className="assistant-image" ref={host}>
      {src && (
        <button
          type="button"
          className="assistant-image-expand"
          aria-label={t('image.openFullScreen')}
          onClick={() => setExpanded(true)}
        >
          <img src={src} alt={name} loading="lazy" decoding="async" />
        </button>
      )}
      <button
        type="button"
        className="assistant-image-download"
        aria-label={t('files.download')}
        title={t('files.download')}
        disabled={data === ''}
        onClick={() => downloadImage(name, mediaType, data)}
      >
        <DownloadIcon size={18} />
      </button>
      {expanded && src && (
        <dialog
          open
          className="assistant-image-lightbox"
          aria-modal="true"
          aria-label={name}
          onClick={() => setExpanded(false)}
          onKeyDown={(event) => event.key === 'Escape' && setExpanded(false)}
        >
          <button
            type="button"
            className="assistant-image-lightbox-close"
            aria-label={t('common.close')}
            onClick={() => setExpanded(false)}
          >
            ×
          </button>
          <img src={src} alt={name} />
        </dialog>
      )}
    </figure>
  );
}
