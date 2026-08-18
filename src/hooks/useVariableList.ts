import { useEffect, useState } from 'react';
import { getVehicleVariableList } from '../api/nhtsa';
import type { VariableCache, VehicleVariable } from '../types';

const CACHE_KEY = 'vin-decoder-variables';

function readCachedVariables(): VariableCache | null {
  try {
    const parsed: unknown = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? 'null');
    if (!parsed || typeof parsed !== 'object') return null;
    const cache = parsed as VariableCache;
    return Array.isArray(cache.results) ? cache : null;
  } catch {
    return null;
  }
}

function cacheVariables(payload: VariableCache): void {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota / private-mode failures.
  }
}

export function useVariableList(): {
  variables: VehicleVariable[];
  loading: boolean;
  error: string;
} {
  const [variables, setVariables] = useState<VehicleVariable[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    const cached = readCachedVariables();

    if (cached) {
      setVariables(cached.results);
      setLoading(false);
      return undefined;
    }

    getVehicleVariableList()
      .then((data) => {
        if (cancelled) return;
        const payload: VariableCache = { results: data.Results ?? [] };
        setVariables(payload.results);
        cacheVariables(payload);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Unable to load variables.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { variables, loading, error };
}
