import { createCookie } from "../utils/create-cookie";
import type { User } from "./user";

export interface Round {
  id: string;
  startTime: string;
  endTime: string;
  totalScore: number;
  createdAt: string;
}

type CreateRoundResponse = Round;

export const createRound = async () => {
  const response = await fetch(`/api/v1/rounds`, {
    method: "POST",
    credentials: "include",
    headers: {
      Cookie: createCookie("token", localStorage.getItem("token")!),
    },
  });

  const json = await response.json();

  return json as CreateRoundResponse;
};

export interface RoundStat {
  taps: number;
  score: number;
}

export interface RoundTopStat extends RoundStat {
  user: User;
}

export interface RoundDetail {
  myStats: RoundStat;
  round: Round;
  topStats: RoundTopStat[];
}

type GetRoundDetailResponse = RoundDetail;

export const getRoundDetail = async (roundId: string) => {
  const response = await fetch(`/api/v1/rounds/${roundId}`, {
    method: "GET",
    credentials: "include",
    headers: {
      Cookie: createCookie("token", localStorage.getItem("token")!),
    },
  });

  const json = await response.json();

  return json as GetRoundDetailResponse;
};

type RoundTapResponse = RoundStat;

export const roundTap = async (roundId: string) => {
  const response = await fetch(`/api/v1/rounds/${roundId}/tap`, {
    method: "POST",
    credentials: "include",
    headers: {
      Cookie: createCookie("token", localStorage.getItem("token")!),
    },
  });

  const json = await response.json();

  return json as RoundTapResponse;
};
