import { useState } from "react";
import { useNotifications } from "../hooks/useNotifications";
import NotificationCard from "../components/NotificationCard";
import {
  Container,
  Typography,
  Select,
  MenuItem
} from "@mui/material";

export default function Filter() {
  const [type, setType] = useState("Event");

  const { data } = useNotifications({});

  const filteredData = data.filter(
    (item) => item.Type === type
  );

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h5">Filter Notifications</Typography>

      <Select
        value={type}
        onChange={(e) => setType(e.target.value)}
        sx={{ mt: 2, mb: 2 }}
      >
        <MenuItem value="Event">Event</MenuItem>
        <MenuItem value="Result">Result</MenuItem>
        <MenuItem value="Placement">Placement</MenuItem>
      </Select>

      {filteredData.map((item) => (
        <NotificationCard key={item.ID} item={item} />
      ))}
    </Container>
  );
}