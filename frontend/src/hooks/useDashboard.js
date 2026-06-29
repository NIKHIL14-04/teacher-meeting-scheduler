import { useEffect, useState } from "react";
import { getDashboard } from "../services/meeting.service";

export default function useDashboard() {
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      const res = await getDashboard();
      setDashboard(res.data);
    } catch (err) {
      console.log(err);
    }
  }

  return {
    dashboard,
    loadDashboard,
  };
}