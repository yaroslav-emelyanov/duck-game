import type { PropsWithChildren } from "react";
import { SWRConfig } from "swr";

export const SwrProvider: React.FC<PropsWithChildren> = ({ children }) => (
  <SWRConfig
    value={{
      fetcher: (resource, init) =>
        fetch(resource, init).then((res) => res.json()),
    }}
  >
    {children}
  </SWRConfig>
);
