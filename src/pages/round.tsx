import { Button, Flex, Heading } from "@chakra-ui/react";
import { useNavigate } from "react-router";

import { Username } from "../components/username";
import { RoundDetailProvider } from "../contexts/round";
import { RoundGame } from "../components/round-game";

export const Round = () => {
  const navigate = useNavigate();

  return (
    <RoundDetailProvider>
      <Flex direction="column" py="4" gap="4">
        <Flex align="center">
          <Button onClick={() => navigate("/rounds")} variant="ghost">Назад</Button>
          <Heading textAlign="center" flexGrow="1">
            Раунд
          </Heading>
          <Username />
        </Flex>

        <Flex justify="center">
          <RoundGame />
        </Flex>
      </Flex>
    </RoundDetailProvider>
  );
};
