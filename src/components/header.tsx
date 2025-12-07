import { Button, Container, Flex } from "@chakra-ui/react";
import { useNavigate } from "react-router";

export const Header = () => {
  const navigate = useNavigate();

  return (
    <Flex bgColor="bg.panel">
      <Container px="4">
        <Flex justify="flex-end" py="4" align="center">
          <Button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/login");
            }}
            size="sm"
          >
            Выйти
          </Button>
        </Flex>
      </Container>
    </Flex>
  );
};
