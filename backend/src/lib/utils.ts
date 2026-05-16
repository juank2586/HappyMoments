export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(price);
};

export const validatePaginationParams = (
  page: unknown,
  limit: unknown
): { page: number; limit: number } => {
  const defaultPage = 1;
  const defaultLimit = 10;

  const parsedPage = typeof page === 'string' ? parseInt(page, 10) : defaultPage;
  const parsedLimit = typeof limit === 'string' ? parseInt(limit, 10) : defaultLimit;

  return {
    page: isNaN(parsedPage) || parsedPage < 1 ? defaultPage : parsedPage,
    limit: isNaN(parsedLimit) || parsedLimit < 1 ? defaultLimit : Math.min(parsedLimit, 100),
  };
};

export const generateSkip = (page: number, limit: number): number => {
  return (page - 1) * limit;
};