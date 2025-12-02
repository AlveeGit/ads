import React from "react";
import { Card } from "@/components/ui/Card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

// Sample data - in a real app, this would come from your API
const sampleData = [
  { date: "2024-01", impressions: 4000, ctr: 2.4 },
  { date: "2024-02", impressions: 3000, ctr: 1.8 },
  { date: "2024-03", impressions: 2000, ctr: 2.8 },
  { date: "2024-04", impressions: 2780, ctr: 3.2 },
  { date: "2024-05", impressions: 1890, ctr: 2.9 },
  { date: "2024-06", impressions: 2390, ctr: 3.5 },
];

const Analytics: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Campaign Analytics</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Impressions Chart */}
        <Card className="p-4">
          <h2 className="text-xl font-semibold mb-4">Impressions Over Time</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sampleData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="impressions"
                  stroke="#8884d8"
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* CTR Chart */}
        <Card className="p-4">
          <h2 className="text-xl font-semibold mb-4">
            Click-Through Rate (CTR)
          </h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sampleData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="ctr" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Summary Cards */}
        <Card className="p-4">
          <h3 className="text-lg font-semibold mb-2">Total Impressions</h3>
          <p className="text-3xl font-bold">
            {sampleData
              .reduce((acc, curr) => acc + curr.impressions, 0)
              .toLocaleString()}
          </p>
        </Card>

        <Card className="p-4">
          <h3 className="text-lg font-semibold mb-2">Average CTR</h3>
          <p className="text-3xl font-bold">
            {(
              sampleData.reduce((acc, curr) => acc + curr.ctr, 0) /
              sampleData.length
            ).toFixed(2)}
            %
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
