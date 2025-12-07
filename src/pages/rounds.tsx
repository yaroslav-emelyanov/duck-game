import { Flex, Heading, Text } from "@chakra-ui/react";

import { CreateRoundButton } from "../components/create-round-button";
import { RoundList } from "../components/round-list";
import { Username } from "../components/username";

export const Rounds = () => {
  return (
    <Flex direction="column" py="4" gap="4">
      <Flex align="center">
        <Heading textAlign="center" flexGrow="1">
          Список раундов
        </Heading>
        <Username />
      </Flex>
      <Flex>
        <CreateRoundButton />
      </Flex>
      <RoundList />
    </Flex>
  );
};
