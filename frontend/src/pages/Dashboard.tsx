import React from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface DashboardProps {
  data: any;
  loading: boolean;
  error: string | null;
}

export default function Dashboard({ data, loading, error }: DashboardProps) {
  if (loading) return <div className="p-8">Loading...</div>;
  if (error) return <div className="p-8 text-red-600">Error: {error}</div>;
  if (!data) return <div className="p-8">No data</div>;

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Business Dashboard</h1>
        <p className="text-gray-600">Real-time overview of your agency</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard
          title="Revenue (This Month)"
          value={`$${(data.revenue.thisMonthPaid || 0).toLocaleString()}`}
          subtitle="Paid invoices"
        />
        <MetricCard
          title="Total Invoiced"
          value={`$${(data.revenue.thisMonthInvoiced || 0).toLocaleString()}`}
          subtitle="Sent + Paid"
        />
        <MetricCard
          title="Active Projects"
          value={data.projects.active}
          subtitle={`${data.projects.atRisk} at risk`}
        />
        <MetricCard
          title="Top Clients"
          value={data.topClients.length}
          subtitle="By LTV"
        />
      </div>

      {/* Upcoming Deadlines */}
      {data.projects.atRiskList && data.projects.atRiskList.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Deadlines This Week</h2>
          <div className="space-y-2">
            {data.projects.atRiskList.slice(0, 5).map((project: any) => (
              <div
                key={project.id}
                className="flex justify-between items-center p-3 bg-yellow-50 border border-yellow-200 rounded"
              >
                <span className="font-medium">{project.title}</span>
                <span className="text-sm text-gray-600">
                  {new Date(project.deadline).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Top Clients */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Top Clients</h2>
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Name</th>
              <th className="text-left py-2">LTV</th>
              <th className="text-left py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.topClients.map((client: any) => (
              <tr key={client.id} className="border-b hover:bg-gray-50">
                <td className="py-3">{client.name}</td>
                <td className="py-3">${client.ltv.toLocaleString()}</td>
                <td className="py-3">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      client.status === "ACTIVE"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {client.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Top Campaigns */}
      {data.topCampaigns && data.topCampaigns.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Top Performing Campaigns</h2>
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Campaign</th>
                <th className="text-left py-2">Platform</th>
                <th className="text-left py-2">Spend</th>
                <th className="text-left py-2">ROAS</th>
              </tr>
            </thead>
            <tbody>
              {data.topCampaigns.map((campaign: any) => (
                <tr key={campaign.id} className="border-b hover:bg-gray-50">
                  <td className="py-3">{campaign.name}</td>
                  <td className="py-3">{campaign.platform}</td>
                  <td className="py-3">${campaign.spend.toLocaleString()}</td>
                  <td className="py-3">
                    <span className="font-bold text-green-600">
                      {campaign.roas ? campaign.roas.toFixed(2) : "N/A"}x
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function MetricCard({
  title,
  value,
  subtitle,
}: {
  title: string;
  value: string | number;
  subtitle: string;
}) {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <p className="text-gray-600 text-sm font-medium">{title}</p>
      <p className="text-3xl font-bold mt-2">{value}</p>
      <p className="text-gray-500 text-xs mt-1">{subtitle}</p>
    </div>
  );
}
