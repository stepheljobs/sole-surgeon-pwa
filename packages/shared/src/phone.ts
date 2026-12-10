/**
 * Normalizes a phone number toward E.164. Philippine formats (09xx..., 639xx..., +639xx...)
 * become +639xxxxxxxxx. Anything else that already starts with + is kept as digits only.
 * Returns the cleaned input unchanged when it cannot be normalized, so validation can reject it.
 */
export function normalizePhone(input: string): string {
  const trimmed = input.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');

  if (hasPlus) return `+${digits}`;
  if (/^09\d{9}$/.test(digits)) return `+63${digits.slice(1)}`;
  if (/^639\d{9}$/.test(digits)) return `+${digits}`;
  return trimmed;
}

/** E.164: a plus sign, a non-zero country digit, up to 15 digits in total. */
export function isE164(value: string): boolean {
  return /^\+[1-9]\d{7,14}$/.test(value);
}
