import React, { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "./pages/Dashboard";
import Sidebar from "./components/Sidebar";

interface DashboardData {
  revenue: {
    thisMonthPaid: number;
    thisMonthInvoiced: number;
  };
  projects: {
    active: number;
    atRisk: number;
  };
  topClients: any[];
  teamWorkload: any[];
  topCampaigns: any[];
}

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function App() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if API URL is configured
    if (!API_URL || API_URL === "http://localhost:3000") {
      console.warn("VITE_API_URL not configured. Using localhost.");
    }

    const fetchDashboardData = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/dashboard/overview`);
        setData(response.data);
      } catch (err: any) {
        console.error("Dashboard fetch error:", err);
        setError(
          err.response?.data?.error ||
          err.message ||
          "Failed to fetch dashboard data"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <Dashboard data={data} loading={loading} error={error} />
      </main>
    </div>
  );
}
