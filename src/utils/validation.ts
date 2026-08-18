export const VIN_MAX_LENGTH = 17;

const VIN_PATTERN = /^[A-Z0-9]+$/;
const INJECTION_PATTERN = /[<>"'`;\\/]|script|javascript:|on\w+=/i;

export type VinValidation = {
  ok: boolean;
  vin: string;
  error: string;
};

export function normalizeVin(value: string): string {
  return value.toUpperCase().replace(/\s+/g, '');
}

export function validateVin(rawValue: string): VinValidation {
  const vin = normalizeVin(rawValue);

  if (!vin) {
    return { ok: false, vin, error: 'Enter a VIN code.' };
  }

  if (INJECTION_PATTERN.test(rawValue) || INJECTION_PATTERN.test(vin)) {
    return { ok: false, vin, error: 'VIN contains invalid or unsafe characters.' };
  }

  if (vin.length > VIN_MAX_LENGTH) {
    return {
      ok: false,
      vin: vin.slice(0, VIN_MAX_LENGTH),
      error: 'VIN cannot be longer than 17 characters.',
    };
  }

  if (!VIN_PATTERN.test(vin)) {
    return {
      ok: false,
      vin,
      error: 'Use only letters and numbers — no spaces or special symbols.',
    };
  }

  return { ok: true, vin, error: '' };
}
