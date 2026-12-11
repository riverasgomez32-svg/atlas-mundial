export const formatNumber = (num) => {
  if (num === undefined || num === null) return 'N/D';
  return new Intl.NumberFormat('es-MX').format(num);
};

export const formatCurrencies = (currencies) => {
  if (!currencies) return 'N/D';
  return Object.values(currencies)
    .map((c) => `${c.name}${c.symbol ? ` (${c.symbol})` : ''}`)
    .join(', ');
};

export const formatLanguages = (languages) => {
  if (!languages) return 'N/D';
  return Object.values(languages).join(', ');
};