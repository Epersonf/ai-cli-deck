import { useT } from '../../shared/i18n/store';
import { DownloadIcon } from '../../shared/ui/GlyphIcons';

interface AndroidBridge {
  saveBase64(name: string, mediaType: string, data: string): void;
}

interface Props {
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
export function ImageCard({ mediaType, data, name }: Props) {
  const t = useT();
  const src = `data:${mediaType};base64,${data}`;
  return (
    <figure className="assistant-image">
      <img src={src} alt={name} />
      <button
        type="button"
        className="assistant-image-download"
        aria-label={t('files.download')}
        title={t('files.download')}
        onClick={() => downloadImage(name, mediaType, data)}
      >
        <DownloadIcon size={18} />
      </button>
    </figure>
  );
}
