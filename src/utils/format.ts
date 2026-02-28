export const formatDateTime = (isoDate: string) =>
  new Date(isoDate).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

export const toPercent = (value: number) => `${Math.round(value)}%`;

export const shortHash = (hash: string) => `${hash.slice(0, 12)}...`;
