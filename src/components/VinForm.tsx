import type { FormEvent } from 'react';
import type { DecodeStatus } from '../types';
import { VIN_MAX_LENGTH } from '../utils/validation';
import { cx, fieldLabel, textInput } from '../styles/ui';

const EXAMPLES = ['1FTFW1CT5DFC10312', 'JN1AZ4EH7DM430111', 'WDDGF3BB4DF968608', 'WVGEK9BP3CD010788'] as const;

const statusStyles: Record<DecodeStatus, string> = {
  idle: 'border-line bg-wash focus-visible:outline-accent',
  success: 'border-ok bg-ok-soft ring-1 ring-ok/70 focus-visible:outline-ok',
  warning: 'border-warn bg-warn-soft ring-1 ring-warn/70 focus-visible:outline-warn',
  error: 'border-danger bg-danger-soft ring-1 ring-danger/70 focus-visible:outline-danger',
};

type VinFormProps = {
  value: string;
  error: string;
  status?: DecodeStatus;
  loading: boolean;
  onChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onExample: (vin: string) => void;
};

export default function VinForm({
  value,
  error,
  status = 'idle',
  loading,
  onChange,
  onSubmit,
  onExample,
}: VinFormProps) {
  return (
    <form onSubmit={onSubmit} noValidate>
      <label className={fieldLabel} htmlFor="vin-input">
        VIN
      </label>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <input
          id="vin-input"
          name="vin"
          type="text"
          inputMode="text"
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck="false"
          maxLength={VIN_MAX_LENGTH}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="17-character VIN"
          aria-invalid={status === 'error'}
          aria-describedby={error ? 'vin-error' : undefined}
          className={cx(textInput, 'font-mono tracking-wide', statusStyles[status])}
        />
        <button
          type="submit"
          className="w-full rounded-xl bg-accent px-5 py-3 font-semibold whitespace-nowrap text-white hover:bg-accent-dark disabled:cursor-wait disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
          disabled={loading}
        >
          {loading ? 'Decoding…' : 'Decode'}
        </button>
      </div>
      {error ? (
        <p
          id="vin-error"
          className={cx('mt-2 mb-0 text-sm', status === 'warning' ? 'text-warn' : 'text-danger')}
          role="alert"
        >
          {error}
        </p>
      ) : null}
      <ul className="mt-4 mb-0 flex list-none flex-wrap gap-2 p-0">
        {EXAMPLES.map((vin) => (
          <li key={vin}>
            <button
              type="button"
              className="rounded-full border border-line bg-transparent px-2.5 py-1 font-mono text-xs tracking-wide text-muted hover:border-accent hover:text-ink disabled:cursor-wait disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              onClick={() => onExample(vin)}
              disabled={loading}
            >
              {vin}
            </button>
          </li>
        ))}
      </ul>
    </form>
  );
}
