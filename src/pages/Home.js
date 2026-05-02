import { useMemo, useState } from "react";
import NotificationCard from "../components/NotificationCard";
import { useNotifications } from "../hooks/useNotifications";
import { Container, Typography, CircularProgress } from "@mui/material";

export default function Home() {
  const params = useMemo(() => ({}), []);
  const { data, loading, error } = useNotifications(params);

  const [readIds, setReadIds] = useState([]);

  const handleRead = (id) => {
    setReadIds((prev) => [...prev, id]);
  };

  if (loading) return <CircularProgress />;
  if (error) return <p>{error}</p>;

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h5">All Notifications</Typography>

      {data.map((item) => (
        <NotificationCard
          key={item.ID}
          item={item}
          isRead={readIds.includes(item.ID)}
          onRead={handleRead}
        />
      ))}
    </Container>
  );
}