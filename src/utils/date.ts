import { DateTime, Duration } from "luxon";

export const formatDateTime = (dateString: string): string => {
  const date = DateTime.fromISO(dateString);

  return date.setLocale("ru-RU").toFormat("dd.MM.yyyy, HH:mm:ss");
};

export const formatDuration = (milliseconds: number): string => {
  const duration = Duration.fromMillis(milliseconds);

  return duration.toFormat("mm:ss");
};
