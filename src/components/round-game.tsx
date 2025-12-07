import { useRoundDetail } from "../contexts/round";
import { getEventStatus } from "../utils/get-event-status";

import { NotStartedGame } from "./not-started-game";
import { CompletedGame } from "./completed-game";
import { ActiveGame } from "./active-game";

export const RoundGame = () => {
  const { round } = useRoundDetail();

  const status = getEventStatus(round.startTime, round.endTime);

  if (status === "active") {
    return <ActiveGame />;
  }

  if (status === "completed") {
    return <CompletedGame />;
  }

  return <NotStartedGame />;
};
