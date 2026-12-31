export function formatDataForApi(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getLast7DaysRange() {
  const to = new Date();
  const from = new Date();
  from.setDate(to.getDate() - 7);

  return {
    from: formatDataForApi(from),
    to: formatDataForApi(to),
  };
}
