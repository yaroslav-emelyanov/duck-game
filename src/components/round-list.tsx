import useSWR from "swr";
import { Flex, Spinner } from "@chakra-ui/react";

import type { Round } from "../api/round";
import { RoundItem } from "./round-item";

export const RoundList = () => {
  const { data, isLoading } = useSWR<{ data: Round[] }>(`/api/v1/rounds`);

  if (isLoading) {
    return <Spinner size="lg" />;
  }

  return (
    <Flex direction="column" gap="4">
      {data?.data.map((round) => (
        <RoundItem round={round} key={round.id} />
      ))}
    </Flex>
  );
};
