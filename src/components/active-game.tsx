import { Flex, Text } from "@chakra-ui/react";
import useSWR, { useSWRConfig } from "swr";
import { useParams } from "react-router";

import { TapZone } from "./tap-zone";
import { useTime } from "../utils/use-time";
import { formatDuration } from "../utils/date";
import { useCallback, useState } from "react";
import { roundTap, type RoundDetail } from "../api/round";
import { useRoundDetail } from "../contexts/round";

const Score = () => {
  const { id } = useParams<"id">();

  const { data } = useSWR<RoundDetail>(`/api/v1/rounds/${id}`, {
    refreshInterval: 1000,
  });

  return data?.myStats.score;
};

export const ActiveGame = () => {
  const { cache, mutate } = useSWRConfig();

  const { round } = useRoundDetail();

  const [disabled, setDisabled] = useState(false);

  const timeLeft = useTime(round.endTime, () => {
    const key = `/api/v1/rounds/${round.id}`;

    // Принудительно обновить roundDetail
    cache.delete(key);
    mutate(key);

    setDisabled(true);
  });

  const handleTap = useCallback(() => roundTap(round.id), [round.id]);

  return (
    <Flex direction="column" gap="4">
      <TapZone onClick={handleTap} disabled={disabled} />

      <div>
        <Text textAlign="center">Раунд активен!</Text>
        <Text textAlign="center">
          До конца осталось: {formatDuration(timeLeft)}
        </Text>
        <Text textAlign="center">
          Мои очки <Score />
        </Text>
      </div>
    </Flex>
  );
};
