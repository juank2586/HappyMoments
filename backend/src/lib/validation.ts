const SAFE_PATTERN = /^[a-zA-Z0-9_\- ]+$/;
const CATEGORY_PATTERN = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
const ID_PATTERN = /^[a-zA-Z0-9]+$/;

export const sanitizeString = (input: unknown, maxLength = 100): string => {
  if (typeof input !== 'string') return '';
  return input.trim().slice(0, maxLength);
};

export const sanitizeNumber = (input: unknown, defaultValue = 1, min = 1, max = 100): number => {
  if (typeof input === 'string') {
    const parsed = parseInt(input, 10);
    if (isNaN(parsed)) return defaultValue;
    return Math.max(min, Math.min(max, parsed));
  }
  return defaultValue;
};

export const sanitizeCategory = (input: unknown): string | undefined => {
  const sanitized = sanitizeString(input, 50);
  if (!sanitized) return undefined;
  if (!CATEGORY_PATTERN.test(sanitized)) return undefined;
  return sanitized;
};

export const sanitizeProductId = (input: unknown): string | undefined => {
  const sanitized = sanitizeString(input, 50);
  if (!sanitized) return undefined;
  if (!ID_PATTERN.test(sanitized)) return undefined;
  return sanitized;
};

export const validatePaginationInput = (
  page: unknown,
  limit: unknown
): { page: number; limit: number } => {
  return {
    page: sanitizeNumber(page, 1, 1, 1000),
    limit: sanitizeNumber(limit, 10, 1, 100),
  };
};