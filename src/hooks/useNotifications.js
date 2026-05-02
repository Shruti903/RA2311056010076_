import { useEffect, useState } from "react";
import { getNotifications } from "../services/api";
import { logEvent } from "../middleware/logger";

export const useNotifications = (params) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const res = await getNotifications(params);

        setData(Array.isArray(res) ? res : []);
        setError(null);

      } catch (err) {
        setError("Failed to load notifications");

        setData([
          {
            ID: "1",
            Type: "Event",
            Message: "Tech Fest",
            Timestamp: "2026-04-22"
          }
        ]);

        logEvent("error", "hook", "Fallback used");

      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [params]); 

  return { data, loading, error };
};