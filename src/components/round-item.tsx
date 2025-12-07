import { Card, Link } from "@chakra-ui/react";

import { useNavigate } from "react-router";
import type { Round } from "../api/round";
import { formatDateTime } from "../utils/date";
import { getRoundStatus } from "../utils/round";

interface Props {
  round: Round;
}

export const RoundItem: React.FC<Props> = ({ round }) => {
  const navigate = useNavigate();

  return (
    <Card.Root cursor="pointer" onClick={() => navigate(`/rounds/${round.id}`)}>
      <Card.Body gap="2">
        <Card.Title mt="2">
          Round ID: <Link>{round.id}</Link>
        </Card.Title>
        <Card.Description>
          Start: {formatDateTime(round.startTime)}
        </Card.Description>
        <Card.Description>
          End: {formatDateTime(round.endTime)}
        </Card.Description>
      </Card.Body>
      <Card.Footer>Статус: {getRoundStatus(round)}</Card.Footer>
    </Card.Root>
  );
};
