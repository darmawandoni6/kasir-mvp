export const formatDateTimeID = (value: Date | string | number): string => {
  const date = new Date(value);

  // validasi date
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  const res = new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
    .format(date)
    .replace(':', '.')
    .replace(' pukul ', ' ');

  return res;
};
