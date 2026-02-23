export const toCurrency = (value?: number): string => {
  if (value === undefined || Number.isNaN(value)) return '--';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(value);
};

export const toNumber = (value?: number, fractionDigits = 1): string => {
  if (value === undefined || Number.isNaN(value)) return '--';
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: fractionDigits }).format(value);
};

export const toCompactDate = (dateStr?: string): string => {
  if (!dateStr) return '--';
  const dt = new Date(dateStr);
  if (Number.isNaN(dt.getTime())) return '--';
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(dt);
};
