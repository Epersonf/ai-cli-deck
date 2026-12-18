import { useEffect, useRef, useState } from 'react';

interface Props {
  source: string;
  alt: string;
  title?: string | undefined;
}

/** Defers image decoding until its placeholder approaches the visible chat viewport. */
export function MarkdownImage({ source, alt, title }: Props) {
  const host = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = host.current;
    if (!node || visible) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: '500px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);
  return (
    <span ref={host} className="md-image-slot">
      {visible && <img src={source} alt={alt} title={title} loading="lazy" decoding="async" />}
    </span>
  );
}
