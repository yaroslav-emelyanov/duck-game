import { useUser } from "../contexts/user";

export const Username = () => {
  const { username } = useUser();

  return username;
};
