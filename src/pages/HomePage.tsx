import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import VinForm from '../components/VinForm';
import HistoryList from '../components/HistoryList';
import DecodeResults from '../components/DecodeResults';
import { Page, PageSection } from '../components/Page';
import {
  decodeVin,
  filledDecodeResults,
  getDecodeFeedback,
  getDecodeStatus,
  getVehicleSummary,
} from '../api/nhtsa';
import { readHistory, saveHistoryEntry } from '../utils/history';
import { normalizeVin, validateVin, VIN_MAX_LENGTH } from '../utils/validation';
import { muted } from '../styles/ui';
import type { DecodeEntry } from '../types';

export default function HomePage() {
  const [vinInput, setVinInput] = useState('');
  const [inputError, setInputError] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<DecodeEntry[]>(() => readHistory());
  const [decode, setDecode] = useState<DecodeEntry | null>(null);
  const requestId = useRef(0);

  useEffect(() => {
    return () => {
      requestId.current += 1;
    };
  }, []);

  const matchedDecode = decode?.vin === vinInput ? decode : null;
  const status = inputError ? 'error' : matchedDecode ? getDecodeStatus(matchedDecode) : 'idle';
  const error = inputError || (matchedDecode ? getDecodeFeedback(matchedDecode) : '');

  const shownResults = useMemo(() => {
    if (!matchedDecode?.results.length) return null;
    return matchedDecode;
  }, [matchedDecode]);

  function handleChange(nextValue: string) {
    const next = normalizeVin(nextValue).slice(0, VIN_MAX_LENGTH);
    setVinInput(next);
    if (inputError) setInputError('');
  }

  async function runDecode(rawVin: string) {
    const check = validateVin(rawVin);
    setVinInput(check.vin);

    if (!check.ok) {
      setInputError(check.error);
      return;
    }

    const cached = history.find((item) => item.vin === check.vin);
    if (cached) {
      setDecode(cached);
      setHistory(saveHistoryEntry(cached));
      return;
    }

    const currentRequest = requestId.current + 1;
    requestId.current = currentRequest;
    setLoading(true);
    setInputError('');

    try {
      const data = await decodeVin(check.vin);
      if (currentRequest !== requestId.current) return;

      const rawResults = data.Results ?? [];
      const entry: DecodeEntry = {
        vin: check.vin,
        message: data.Message ?? '',
        summary: getVehicleSummary(rawResults),
        results: filledDecodeResults(rawResults),
        rawResults,
        decodedAt: Date.now(),
      };

      setDecode(entry);
      if (getDecodeStatus(entry) !== 'error') setHistory(saveHistoryEntry(entry));
    } catch (err: unknown) {
      if (currentRequest !== requestId.current) return;
      setDecode({
        vin: check.vin,
        ok: false,
        message: err instanceof Error ? err.message : 'Unable to decode this VIN.',
        summary: '',
        results: [],
        rawResults: [],
        decodedAt: Date.now(),
      });
    } finally {
      if (currentRequest === requestId.current) setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void runDecode(vinInput);
  }

  function handleHistorySelect(item: DecodeEntry) {
    setVinInput(item.vin);
    setInputError('');
    setDecode(item);
    setHistory(saveHistoryEntry(item));
  }

  return (
    <Page
      title="VIN Decoder"
      help={{
        label: 'What is a VIN?',
        content: (
          <>
            A VIN (Vehicle Identification Number) is a unique 17-character code assigned to a vehicle.
            Decode it to see make, model, plant, engine, and safety details from NHTSA. Letters and
            numbers only. Missing values mean NHTSA has no data for that field — not that the feature
            is absent.
          </>
        ),
      }}
    >
      <PageSection labelledBy="decode-heading">
        <h2 id="decode-heading" className="sr-only">
          Decode a VIN
        </h2>
        <VinForm
          value={vinInput}
          error={error}
          status={status}
          loading={loading}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onExample={(example) => {
            setVinInput(example);
            setInputError('');
            void runDecode(example);
          }}
        />
      </PageSection>

      <PageSection labelledBy="history-heading">
        <h2 id="history-heading" className={`${muted} mb-3 text-sm font-medium`}>
          Recent
        </h2>
        <HistoryList items={history} activeVin={decode?.vin} onSelect={handleHistorySelect} />
      </PageSection>

      {shownResults ? (
        <PageSection labelledBy="results-heading">
          <h2 id="results-heading" className="mb-4 text-xl font-semibold tracking-tight">
            {shownResults.summary || shownResults.vin}
          </h2>
          <DecodeResults results={shownResults.results} />
        </PageSection>
      ) : null}
    </Page>
  );
}
