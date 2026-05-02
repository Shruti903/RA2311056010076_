import axios from "axios";
import { logEvent } from "../middleware/logger";

const BASE_URL = "http://20.207.122.201/evaluation-service";

export const getNotifications = async (params = {}) => {
  try {
    const res = await axios.get(`${BASE_URL}/notifications`, {
      params,
      headers: {
        Authorization: "Bearer test-token"
      }
    });

    logEvent("info", "api", "Fetched notifications");

    return Array.isArray(res.data?.notifications)
      ? res.data.notifications
      : [];

  } catch (error) {
    console.error(error.response?.data || error.message);

    logEvent("error", "api", "API failed, using fallback");

  return [
  { ID: "1", Type: "Event", Message: "Tech Fest", Timestamp: "2026-04-22 17:51:30" },
  { ID: "2", Type: "Placement", Message: "Hiring Drive", Timestamp: "2026-04-22 17:51:18" },
  { ID: "3", Type: "Result", Message: "Mid Sem Results", Timestamp: "2026-04-22 17:50:30" },
  { ID: "4", Type: "Event", Message: "Hackathon", Timestamp: "2026-04-22 16:40:10" },
  { ID: "5", Type: "Placement", Message: "Amazon Hiring", Timestamp: "2026-04-22 15:30:00" },
  { ID: "6", Type: "Result", Message: "Lab Results", Timestamp: "2026-04-22 14:10:20" },
  { ID: "7", Type: "Event", Message: "Workshop", Timestamp: "2026-04-22 13:00:00" },
  { ID: "8", Type: "Placement", Message: "Google Hiring", Timestamp: "2026-04-22 12:45:10" },
  { ID: "9", Type: "Result", Message: "Quiz Scores", Timestamp: "2026-04-22 11:20:00" },
  { ID: "10", Type: "Event", Message: "Cultural Fest", Timestamp: "2026-04-22 10:00:00" },
  { ID: "11", Type: "Placement", Message: "Microsoft Hiring", Timestamp: "2026-04-21 18:00:00" },
  { ID: "12", Type: "Result", Message: "Assignment Marks", Timestamp: "2026-04-21 16:00:00" },
  { ID: "13", Type: "Event", Message: "Tech Talk", Timestamp: "2026-04-21 15:20:00" },
  { ID: "14", Type: "Placement", Message: "Infosys Recruitment", Timestamp: "2026-04-21 14:10:00" },
  { ID: "15", Type: "Result", Message: "Internal Marks", Timestamp: "2026-04-21 13:00:00" },
  { ID: "16", Type: "Event", Message: "Alumni Meet", Timestamp: "2026-04-21 12:00:00" },
  { ID: "17", Type: "Placement", Message: "TCS Drive", Timestamp: "2026-04-21 11:30:00" },
  { ID: "18", Type: "Result", Message: "Project Evaluation", Timestamp: "2026-04-21 10:45:00" },
  { ID: "19", Type: "Event", Message: "Sports Day", Timestamp: "2026-04-21 09:30:00" },
  { ID: "20", Type: "Placement", Message: "Wipro Hiring", Timestamp: "2026-04-21 08:15:00" },
  { ID: "21", Type: "Result", Message: "End Sem Schedule", Timestamp: "2026-04-20 17:00:00" },
  { ID: "22", Type: "Event", Message: "Coding Contest", Timestamp: "2026-04-20 15:45:00" },
  { ID: "23", Type: "Placement", Message: "Capgemini Hiring", Timestamp: "2026-04-20 14:30:00" },
  { ID: "24", Type: "Result", Message: "Revaluation Results", Timestamp: "2026-04-20 13:15:00" }
];
  }
};