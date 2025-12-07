import { Flex, Spinner } from "@chakra-ui/react";

export const LoadingIndicator = () => (
    <Flex w='full' height='vh' align="center" justify="center">
        <Spinner size="lg" />
    </Flex>
)