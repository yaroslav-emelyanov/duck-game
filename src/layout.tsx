import { Outlet } from "react-router";
import { UserProvider } from "./contexts/user";
import { Container, Flex } from "@chakra-ui/react";
import { Header } from "./components/header";

export const Layout: React.FC = () => (
  <UserProvider>
    <Flex h="vh" direction="column">
      <Header />
      <Flex bgColor="purple.50" flexGrow="1">
        <Container px="4">
          <Outlet />
        </Container>
      </Flex>
    </Flex>
  </UserProvider>
);
