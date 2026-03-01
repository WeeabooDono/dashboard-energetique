export const getStatus = (load: number): string => {
  if (load > 90) return '🔴';
  if (load > 70) return '🟡';
  return '🟢';
};
