import type { DecodeEntry, DecodeStatus, NhtsaResponse, VehicleVariable, VinDecodeResult } from '../types';

const API_BASE = 'https://vpic.nhtsa.dot.gov/api';

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}). Please try again.`);
  }

  try {
    return (await response.json()) as T;
  } catch {
    throw new Error('The API returned an unexpected response.');
  }
}

export async function decodeVin(vin: string): Promise<NhtsaResponse<VinDecodeResult>> {
  return fetchJson(
    `${API_BASE}/vehicles/decodevin/${encodeURIComponent(vin)}?format=json`,
  );
}

export async function getVehicleVariableList(): Promise<NhtsaResponse<VehicleVariable>> {
  return fetchJson(`${API_BASE}/vehicles/getvehiclevariablelist?format=json`);
}

export function hasFilledValue(value: string | null | undefined): value is string {
  return value !== null && value !== undefined && value.trim() !== '';
}

export function filledDecodeResults(results: VinDecodeResult[] = []): VinDecodeResult[] {
  return results.filter((item) => hasFilledValue(item.Value));
}

export function findResultValue(results: VinDecodeResult[] = [], variableName: string): string {
  const value = results.find((item) => item.Variable === variableName)?.Value;
  return hasFilledValue(value) ? value.trim() : '';
}

function isApiErrorMessage(message: string | undefined): boolean {
  if (!message) return false;
  const lower = message.toLowerCase();
  return /error|fail|invalid|unable/.test(lower) && !lower.includes('successfully');
}

export function getErrorCode(results: VinDecodeResult[] = []): string {
  return findResultValue(results, 'Error Code');
}

export function getErrorText(results: VinDecodeResult[] = []): string {
  return findResultValue(results, 'Error Text');
}

export function getAdditionalErrorText(results: VinDecodeResult[] = []): string {
  return findResultValue(results, 'Additional Error Text');
}

function errorCodes(results: VinDecodeResult[] = []): string[] {
  const code = getErrorCode(results);
  if (!code) return [];
  return code
    .split(/[,;]/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function hasOnlyCleanCode(results: VinDecodeResult[] = []): boolean {
  const codes = errorCodes(results);
  return codes.length === 0 || (codes.length === 1 && codes[0] === '0');
}

export function getVehicleSummary(results: VinDecodeResult[] = []): string {
  const make = findResultValue(results, 'Make');
  const model = findResultValue(results, 'Model');
  const year = findResultValue(results, 'Model Year');
  return [year, make, model].filter(Boolean).join(' ');
}

export function getDecodeStatus(entry: DecodeEntry | null | undefined): DecodeStatus {
  if (!entry) return 'idle';
  if (entry.ok === false) return 'error';

  const results = entry.rawResults ?? [];
  const clean = hasOnlyCleanCode(results);
  const warningText = getAdditionalErrorText(results);
  const decodedVehicle = Boolean(getVehicleSummary(results));

  if (clean && !warningText) return 'success';
  if (clean && warningText) return 'warning';
  if (decodedVehicle) return 'warning';
  return 'error';
}

export function getDecodeFeedback(entry: DecodeEntry | null | undefined): string {
  if (!entry) return '';
  if (entry.ok === false) return entry.message || 'Unable to decode this VIN.';

  const results = entry.rawResults ?? [];
  const additional = getAdditionalErrorText(results);
  const errorText = getErrorText(results);

  if (!hasOnlyCleanCode(results) && errorText) return errorText;
  if (additional) return additional;
  if (isApiErrorMessage(entry.message)) return entry.message;
  return '';
}
