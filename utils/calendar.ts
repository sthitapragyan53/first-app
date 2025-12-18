export function getWeekDates(date = new Date()) {
  const current = new Date(date);
  const day = current.getDay(); // 0 = Sun
  const diff = current.getDate() - day;

  const week: Date[] = [];

  for (let i = 0; i < 7; i++) {
    const d = new Date(current);
    d.setDate(diff + i);
    week.push(d);
  }

  return week;
}

export function formatMonth(date: Date) {
  return date.toLocaleString("default", { month: "long" });
}
