import { Card, CardContent, Typography, Chip } from "@mui/material";
import { logEvent } from "../middleware/logger";

export default function NotificationCard({ item, isRead, onRead }) {

  const handleClick = () => {
    if (!isRead && item?.ID) {
      onRead(item.ID);
      logEvent("info", "component", `Notification ${item.ID} marked as read`);
    }
  };

  const getColor = () => {
    switch (item?.Type) {
      case "Event":
        return "primary";
      case "Result":
        return "success";
      case "Placement":
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <Card
      onClick={handleClick}
      sx={{
        mb: 2,
        borderRadius: 3,
        boxShadow: 2,
        minHeight: "90px",
        cursor: "pointer",

        backgroundColor: isRead ? "#f0f0f0" : "#ffffff",
        border: isRead ? "1px solid #ddd" : "2px solid #1976d2",

        transition: "all 0.2s ease",

        "&:hover": {
          boxShadow: 6,
          backgroundColor: isRead ? "#e6e6e6" : "#f9f9f9"
        }
      }}
    >
      <CardContent>

        {}
        <Chip
          label={item?.Type || "Unknown"}
          color={getColor()}
          size="small"
          sx={{ mb: 1 }}
        />

        {}
        <Typography variant="h6" sx={{ fontWeight: 500 }}>
          {item?.Message || "No Message"}
        </Typography>

        {}
        <Typography variant="caption" color="text.secondary">
          {item?.Timestamp || "No Date"}
        </Typography>

      </CardContent>
    </Card>
  );
}