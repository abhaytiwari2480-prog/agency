export const PHONE_ERROR_MESSAGE = 'Your number is less than 10 digits. Please enter a 10-digit mobile number.';

/**
 * Strip all non-numeric characters so only digits are allowed.
 */
export function sanitizeDigits(value) {
  return String(value || '').replace(/\D/g, '');
}

/**
 * Return true when at least 10 numeric digits are present.
 */
export function isValidTenDigitPhone(value) {
  return sanitizeDigits(value).length >= 10;
}
