import {
  createContext,
  useContext,
  type Context,
  type PropsWithChildren,
} from "react";
import useSWR from "swr";

import { useParams } from "react-router";
import { LoadingIndicator } from "../components/loading-indicator";
import type { RoundDetail } from "../api/round";

const Context = createContext<RoundDetail | null>(null);

export const RoundDetailProvider: React.FC<PropsWithChildren> = ({
  children,
}) => {
  const { id } = useParams<"id">();

  if (!id) {
    throw new Error("id wasn't found");
  }

  const { data, isLoading } = useSWR<RoundDetail>(`/api/v1/rounds/${id}`);

  if (isLoading) {
    return <LoadingIndicator />;
  }

  return <Context.Provider value={data!}>{children}</Context.Provider>;
};

export const useRoundDetail = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error("Use RoundDetailProvider");
  }

  return context;
};
