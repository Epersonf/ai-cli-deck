import { Fragment, memo, useMemo, type MouseEvent } from 'react';
import { useT } from '../../shared/i18n/store';
import { copyText } from '../settings/templateFile';
import { toast } from '../../shared/ui/toast';
import { renderMarkdown } from './renderMarkdown';
import { MarkdownImage } from './MarkdownImage';

/** Opens Markdown links outside the app. */
export function openLink(uri: string): void {
  window.open(uri, '_blank', 'noopener,noreferrer');
}

interface Props {
  text: string;
}

/** An agent's markdown, sanitized; its links and code-copy buttons work through one click handler. */
export const Markdown = memo(function Markdown({ text }: Props) {
  const t = useT();
  const copyLabel = t('chat.copyCode');
  const html = useMemo(() => renderMarkdown(text, copyLabel), [text, copyLabel]);

  const onClick = (event: MouseEvent<HTMLDivElement>): void => {
    const target = event.target as HTMLElement;
    const button = target.closest<HTMLElement>('[data-copy]');
    if (button) {
      const code = button.parentElement?.querySelector('code')?.textContent ?? '';
      void copyText(code)
        .then(() => toast(t('files.copied')))
        .catch(() => undefined);
      return;
    }
    const link = target.closest<HTMLAnchorElement>('a[href]');
    if (!link) return;
    event.preventDefault();
    openLink(link.href);
  };

  return (
    <div className="md" onClick={onClick}>
      <MarkdownContent html={html} />
    </div>
  );
});

function MarkdownContent({ html }: { html: string }) {
  const template = useMemo(() => {
    const parsed = new DOMParser().parseFromString(html, 'text/html');
    const images = [...parsed.querySelectorAll('img')].map((image, index) => ({
      index,
      source: image.getAttribute('src') ?? '',
      alt: image.getAttribute('alt') ?? '',
      title: image.getAttribute('title') ?? undefined,
    }));
    for (const image of parsed.querySelectorAll('img')) image.replaceWith(document.createComment('md-image'));
    const markup = parsed.body.innerHTML;
    const parts = markup.split('<!--md-image-->');
    return { images, parts };
  }, [html]);
  return (
    <>
      {template.parts.map((part, index) => (
        <Fragment key={index}>
          <div className="md-segment" dangerouslySetInnerHTML={{ __html: part }} />
          {template.images[index] && <MarkdownImage {...template.images[index]} />}
        </Fragment>
      ))}
    </>
  );
}
