import type { ChangeEvent } from 'react';

import { number } from './number';

export const handleChange = (e: ChangeEvent<HTMLInputElement>) => ({
  toRupiah: () => {
    const input = e.target.value;

    // keep digits only
    const clean = input.replace(/\D+/g, '');
    const value = number(Number(clean)).toRupiah();
    e.target.value = value;
    return value;
  },
  toNumber: () => {
    const input = e.target.value;

    const value = input.replace(/\D+/g, '');
    e.target.value = value;
    return value;
  },
  toSeparator: () => {
    const input = e.target.value;

    // keep digits only
    const clean = input.replace(/\D+/g, '');
    const value = number(Number(clean)).formatRibuan();
    e.target.value = value;
    return value;
  },
});
