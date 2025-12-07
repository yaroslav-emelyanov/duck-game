import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { ThemeProvider as NextThemeProvider } from "next-themes";
import type { PropsWithChildren } from "react";

export const ThemeProvider: React.FC<PropsWithChildren> = ({ children }) => (
  <ChakraProvider value={defaultSystem}>
    <NextThemeProvider attribute="class" disableTransitionOnChange>
      {children}
    </NextThemeProvider>
  </ChakraProvider>
);
