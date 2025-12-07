import { Flex, Text } from "@chakra-ui/react";

import { useRoundDetail } from "../contexts/round";
import { TapZone } from "./tap-zone";

export const CompletedGame = () => {
  const { round, myStats, topStats } = useRoundDetail();

  const [winner] = topStats;

  return (
    <Flex direction="column" gap="4">
      <TapZone disabled />

      <div>
        <Text textAlign="center">Всего {round.totalScore}</Text>
        <Text textAlign="center">
          Победитель - {winner?.user?.username} {winner?.score}
        </Text>
        <Text textAlign="center">Мои очки {myStats.score}</Text>
      </div>
    </Flex>
  );
};
