import { Button } from "@chakra-ui/react";
import { useState } from "react";
import { mutate } from "swr";

import { useUser } from "../contexts/user";
import { createRound } from "../api/round";

export const CreateRoundButton = () => {
  const [isLoading, setLoading] = useState(false);
  const { role } = useUser();

  if (role !== "ADMIN") {
    return null;
  }

  return (
    <Button
      onClick={async () => {
        try {
          setLoading(true);
          await createRound();
          mutate(`/api/v1/rounds`);
        } catch (e) {
          // TODO
        } finally {
          setLoading(false);
        }
      }}
      loading={isLoading}
    >
      Создать раунд
    </Button>
  );
};
