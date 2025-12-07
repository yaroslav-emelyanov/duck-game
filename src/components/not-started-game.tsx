import { Flex, Text } from "@chakra-ui/react";
import { useSWRConfig } from "swr";

import { TapZone } from "./tap-zone";

import { useTime } from "../utils/use-time";
import { useRoundDetail } from "../contexts/round";
import { formatDuration } from "../utils/date";

export const NotStartedGame = () => {
  const { round } = useRoundDetail();
  const { mutate, cache } = useSWRConfig();

  const timeLeft = useTime(round.startTime, () => {
    const key = `/api/v1/rounds/${round.id}`;

    // Принудительно обновить roundDetail
    cache.delete(key);
    mutate(key);
  });

  return (
    <Flex direction="column" gap="4">
      <TapZone disabled />
      <div>
        <Text textAlign="center">Cooldown</Text>
        <Text textAlign="center">
          до начала раунда - {formatDuration(timeLeft)}
        </Text>
      </div>
    </Flex>
  );
};
