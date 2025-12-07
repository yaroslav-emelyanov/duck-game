import type { Round } from "../api/round";

import { getEventStatus, type EventStatus } from "./get-event-status";

const roundStatusTranslations: Record<EventStatus, string> = {
  active: "Активен",
  completed: "Завершен",
  not_started: "Еще не начат",
};

export const getRoundStatus = (round: Round) => {
  const status = getEventStatus(round.startTime, round.endTime);

  return roundStatusTranslations[status];
};
