'use client';

import { useEffect, useRef, useState } from 'react';
import { useTr } from '../../lib/i18n';

const WIDTH = 1120; // the previews are drawn at this width
const MIN_SCALE = 0.56; // below this the text is unreadable: the frame scrolls sideways instead

/** A component drawn live in a frame (public/brand/previews), scaled to the column. */
export function Preview({ name, label, height }: { name: string; label: string; height: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(Math.max(MIN_SCALE, Math.min(1, entry.contentRect.width / WIDTH))));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="brand-preview" ref={box}>
      <div style={{ width: WIDTH * scale, height: height * scale }}>
        <iframe
          src={`/brand/previews/${name}.html`}
          title={label}
          width={WIDTH}
          height={height}
          loading="lazy"
          tabIndex={-1}
          style={{ transform: `scale(${scale})` }}
        />
      </div>
    </div>
  );
}

/** A value that copies itself when pressed. */
export function CopyValue({ value }: { value: string }) {
  const tr = useTr();
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1400);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <button
      type="button"
      className="brand-copy"
      aria-label={`${tr('Copy', 'Copier')} ${value}`}
      onClick={() =>
        navigator.clipboard?.writeText(value).then(
          () => setCopied(true),
          () => {},
        )
      }
    >
      <span aria-live="polite">{copied ? tr('Copied', 'Copié') : value}</span>
    </button>
  );
}
