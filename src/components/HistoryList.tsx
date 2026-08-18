import type { DecodeEntry } from '../types';
import { cx, muted } from '../styles/ui';

type HistoryListProps = {
  items: DecodeEntry[];
  activeVin?: string;
  onSelect: (item: DecodeEntry) => void;
};

export default function HistoryList({ items, activeVin, onSelect }: HistoryListProps) {
  if (!items.length) {
    return <p className={cx(muted, 'mb-0 text-sm')}>No recent lookups yet.</p>;
  }

  return (
    <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-3">
      {items.map((item) => {
        const isActive = item.vin === activeVin;
        return (
          <li key={item.vin}>
            <button
              type="button"
              className={cx(
                'grid w-full gap-0.5 rounded-xl border border-line bg-wash/60 px-3 py-2.5 text-left text-ink',
                'hover:border-accent',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                isActive && 'border-accent bg-accent-soft',
              )}
              onClick={() => onSelect(item)}
            >
              <span className="break-all font-mono text-sm font-medium">{item.vin}</span>
              <span className="text-sm text-muted">{item.summary || 'Decoded VIN'}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
