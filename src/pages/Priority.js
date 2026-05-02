import { useNotifications } from "../hooks/useNotifications";
import NotificationCard from "../components/NotificationCard";
import { Container, Typography } from "@mui/material";

export default function Priority() {
  const { data } = useNotifications({});

  // ✅ SORT BY LATEST (IMPORTANT)
  const sortedData = [...data].sort(
    (a, b) => new Date(b.Timestamp) - new Date(a.Timestamp)
  );

  // ✅ TAKE TOP 10
  const top10 = sortedData.slice(0, 10);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h5">Top 10 Notifications</Typography>

      {top10.map((item) => (
        <NotificationCard key={item.ID} item={item} />
      ))}
    </Container>
  );
}