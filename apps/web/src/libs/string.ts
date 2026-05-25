export const string = (text: string) => ({
  toAlias: () => {
    if (!text) return '';

    return text
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(w => w[0].toUpperCase())
      .join('');
  },

  toNumber: (defValue: number = 0): number => {
    const str = text.replace(/\D+/g, '');
    if (!str) return defValue;
    return Number(str);
  },
});
