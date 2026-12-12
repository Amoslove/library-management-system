export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  const lateMilliseconds = returnDate.getTime() - dueDate.getTime();

  const lateDays = Math.max(
    0,
    Math.ceil(lateMilliseconds / millisecondsPerDay),
  );

  return lateDays * ratePerDay;
}
