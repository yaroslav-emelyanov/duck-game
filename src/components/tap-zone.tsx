import { Box } from "@chakra-ui/react";

export const TapZone: React.FC<{
  onClick?: () => void;
  disabled?: boolean;
}> = ({ onClick, disabled }) => (
  <Box
    onClick={disabled ? undefined : onClick}
    w={360}
    as="pre"
    cursor={disabled ? "not-allowed" : "pointer"}
  >
    {`│                                       │  
│            ░░░░░░░░░░░░░░░            │  
│          ░░▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░           │  
│        ░░▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░         │  
│        ░░▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░         │  
│      ░░░░▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░░       │  
│    ░░▒▒▒▒░░░░▓▓▓▓▓▓▓▓▓▓▓▓░░░░▒▒▒▒░░   │  
│    ░░▒▒▒▒▒▒▒▒░░░░░░░░░░░░▒▒▒▒▒▒▒▒░░   │  
│    ░░▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒░░   │  
│      ░░▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒░░     │  
│        ░░░░░░░░░░░░░░░░░░░░░░░░░░     │`}
  </Box>
);
