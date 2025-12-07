import { DateTime } from "luxon";

export type EventStatus = "not_started" | "active" | "completed";

export const getEventStatus = (
  startTime: string,
  endTime: string
): EventStatus => {
  const now = DateTime.now();
  const start = DateTime.fromISO(startTime);
  const end = DateTime.fromISO(endTime);

  if (now < start) {
    return "not_started";
  }

  if (now >= start && now <= end) {
    return "active";
  }

  return "completed";
};
