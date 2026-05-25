export const number = (value: number, { isUndefined }: { isUndefined: boolean } = { isUndefined: false }) => {
  return {
    toRupiah: (): string => {
      if (isUndefined) return '';

      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      })
        .format(value)
        .replace(/\s/g, '');
    },
    formatRibuan: (): string => {
      return new Intl.NumberFormat('id-ID').format(value);
    },
  };
};
