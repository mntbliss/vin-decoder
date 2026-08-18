import type { ReactNode } from 'react';
import { useEffect, useId, useRef, useState } from 'react';
import { cx } from '../styles/ui';

type HelpTipProps = {
  label: string;
  children: ReactNode;
};

export default function HelpTip({ label, children }: HelpTipProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  const tipId = useId();

  useEffect(() => {
    if (!open) return undefined;

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <span className="relative inline-flex align-middle" ref={rootRef}>
      <button
        type="button"
        className={cx(
          'inline-flex size-6 items-center justify-center rounded-full border border-line text-xs font-semibold text-muted',
          'hover:border-accent hover:text-ink',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
          open && 'border-accent text-ink',
        )}
        aria-label={label}
        aria-expanded={open}
        aria-controls={tipId}
        onClick={() => setOpen((value) => !value)}
      >
        ?
      </button>
      {open ? (
        <span
          id={tipId}
          role="note"
          className="absolute top-[calc(100%+0.55rem)] left-1/2 z-20 w-[min(18.5rem,calc(100vw-3rem))] -translate-x-1/2 rounded-xl border border-line bg-paper p-3 text-sm font-sans font-normal leading-relaxed tracking-normal text-muted shadow-card sm:left-0 sm:translate-x-0"
        >
          {children}
        </span>
      ) : null}
    </span>
  );
}
