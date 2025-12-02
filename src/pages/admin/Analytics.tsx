import React, { useEffect, useRef, useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@components/ui/Card";
import {
  Users,
  TrendingUp,
  BarChart3,
  DollarSign,
  Eye,
  MousePointer,
  PieChart as PieIcon,
  RefreshCw,
  Loader2,
  Download,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import toast from "react-hot-toast";

const COLORS = [
  "#6366f1",
  "#10b981",
  "#f59e42",
  "#f43f5e",
  "#a21caf",
  "#0ea5e9",
];

const statusOptions = [
  { label: "All", value: "all" },
  { label: "Draft", value: "draft" },
  { label: "Pending", value: "pending_approval" },
  { label: "Approved", value: "approved" },
  { label: "Live", value: "live" },
  { label: "Rejected", value: "rejected" },
  { label: "Expired", value: "expired" },
];

// Mock API fetch
async function fetchAnalyticsData(filters: any) {
  await new Promise((r) => setTimeout(r, 500));
  // Normally, filters would be used in the API call
  return {
    kpis: [
      {
        label: "Total Users",
        value: 1234,
        icon: Users,
        change: "+12%",
        changeType: "positive",
      },
      {
        label: "Active Campaigns",
        value: 89,
        icon: BarChart3,
        change: "+5%",
        changeType: "positive",
      },
      {
        label: "Total Impressions",
        value: 2400000,
        icon: Eye,
        change: "+18%",
        changeType: "positive",
      },
      {
        label: "Total Clicks",
        value: 156000,
        icon: MousePointer,
        change: "+8%",
        changeType: "positive",
      },
      {
        label: "Revenue",
        value: 45200,
        icon: DollarSign,
        change: "+23%",
        changeType: "positive",
      },
      {
        label: "CTR",
        value: "6.5%",
        icon: TrendingUp,
        change: "+2%",
        changeType: "positive",
      },
      {
        label: "Conversion Rate",
        value: "2.1%",
        icon: TrendingUp,
        change: "+0.3%",
        changeType: "positive",
      },
      {
        label: "Avg CPM",
        value: "$12.50",
        icon: DollarSign,
        change: "+0.5%",
        changeType: "positive",
      },
    ],
    chartData: [
      {
        date: "2024-06-01",
        impressions: 320000,
        clicks: 21000,
        revenue: 4000,
        ctr: 6.6,
        conversions: 420,
        cpm: 12.1,
      },
      {
        date: "2024-06-02",
        impressions: 340000,
        clicks: 22000,
        revenue: 4200,
        ctr: 6.5,
        conversions: 440,
        cpm: 12.3,
      },
      {
        date: "2024-06-03",
        impressions: 310000,
        clicks: 20000,
        revenue: 4100,
        ctr: 6.4,
        conversions: 400,
        cpm: 12.0,
      },
      {
        date: "2024-06-04",
        impressions: 350000,
        clicks: 23000,
        revenue: 4300,
        ctr: 6.7,
        conversions: 460,
        cpm: 12.7,
      },
      {
        date: "2024-06-05",
        impressions: 370000,
        clicks: 25000,
        revenue: 4500,
        ctr: 6.8,
        conversions: 480,
        cpm: 13.0,
      },
      {
        date: "2024-06-06",
        impressions: 360000,
        clicks: 24000,
        revenue: 4400,
        ctr: 6.6,
        conversions: 470,
        cpm: 12.8,
      },
      {
        date: "2024-06-07",
        impressions: 340000,
        clicks: 22000,
        revenue: 4200,
        ctr: 6.5,
        conversions: 445,
        cpm: 12.4,
      },
    ],
    campaignStatus: [
      { name: "Draft", value: 12 },
      { name: "Pending", value: 8 },
      { name: "Approved", value: 20 },
      { name: "Live", value: 15 },
      { name: "Rejected", value: 5 },
      { name: "Expired", value: 7 },
    ],
    topCampaigns: [
      { name: "Summer Sale", impressions: 120000 },
      { name: "Brand Awareness", impressions: 95000 },
      { name: "New Product Launch", impressions: 87000 },
      { name: "Holiday Promo", impressions: 80000 },
      { name: "Referral Blitz", impressions: 72000 },
    ],
  };
}

const AUTO_REFRESH_INTERVAL = 30000;

const AdminAnalytics: React.FC = () => {
  const [filters, setFilters] = useState({
    dateRange: "7d",
    status: "all",
  });
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [drilldown, setDrilldown] = useState<any>(null);
  const intervalRef = useRef<any>(null);

  const fetchData = async (showLoading = true) => {
    if (showLoading) setLoading(true);
    const d = await fetchAnalyticsData(filters);
    setData(d);
    setLastUpdated(new Date());
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(
      () => fetchData(false),
      AUTO_REFRESH_INTERVAL
    );
    return () => clearInterval(intervalRef.current);
    // eslint-disable-next-line
  }, [filters]);

  // Export to CSV utility
  const exportCSV = () => {
    if (!data) return;
    const rows = [
      ["Date", "Impressions", "Clicks", "Revenue", "CTR", "Conversions", "CPM"],
      ...data.chartData.map((row: any) => [
        row.date,
        row.impressions,
        row.clicks,
        row.revenue,
        row.ctr,
        row.conversions,
        row.cpm,
      ]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `analytics_export_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Exported analytics as CSV");
  };

  // Drilldown modal
  const DrilldownModal = () =>
    drilldown ? (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
        <div className="bg-background rounded-lg shadow-lg max-w-lg w-full p-6 relative">
          <button
            className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
            onClick={() => setDrilldown(null)}
            aria-label="Close"
          >
            ×
          </button>
          <h2 className="text-xl font-bold mb-2">{drilldown.title}</h2>
          <div className="space-y-2">
            {drilldown.data.map((item: any, i: number) => (
              <div key={i} className="border rounded p-2 flex justify-between">
                <span>{item.name}</span>
                <span className="font-semibold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ) : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <BarChart3 className="h-8 w-8" /> Analytics Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            View system-wide analytics and KPIs.
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-2 md:items-center">
          <select
            className="px-3 py-2 rounded-md border border-input bg-background text-sm"
            value={filters.dateRange}
            onChange={(e) =>
              setFilters((f) => ({ ...f, dateRange: e.target.value }))
            }
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="custom">Custom (not implemented)</option>
          </select>
          <select
            className="px-3 py-2 rounded-md border border-input bg-background text-sm"
            value={filters.status}
            onChange={(e) =>
              setFilters((f) => ({ ...f, status: e.target.value }))
            }
          >
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <button
            className="flex items-center gap-1 px-3 py-2 rounded-md border border-input bg-background text-sm hover:bg-accent"
            onClick={exportCSV}
            title="Export as CSV"
          >
            <Download className="w-4 h-4 mr-1" /> Export CSV
          </button>
          <button
            className="flex items-center gap-1 px-3 py-2 rounded-md border border-input bg-background text-sm hover:bg-accent"
            onClick={() => fetchData()}
            disabled={loading}
            title="Refresh now"
          >
            <RefreshCw
              className={`w-4 h-4 mr-1 ${loading ? "animate-spin" : ""}`}
            />
            Refresh
          </button>
          <span className="text-xs text-muted-foreground ml-2 flex items-center gap-1">
            <Loader2
              className={`w-4 h-4 ${loading ? "animate-spin" : "hidden"}`}
            />
            Last updated: {lastUpdated ? lastUpdated.toLocaleTimeString() : "-"}
          </span>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data?.kpis.map((kpi: any) => (
          <Card key={kpi.label} className="flex flex-col justify-between">
            <CardContent className="flex items-center gap-4 py-6">
              <div className="rounded-full bg-accent p-3">
                <kpi.icon className="w-7 h-7 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {typeof kpi.value === "number"
                    ? kpi.label === "Revenue" || kpi.label === "Avg CPM"
                      ? `$${kpi.value.toLocaleString()}`
                      : kpi.value.toLocaleString()
                    : kpi.value}
                </div>
                <div className="text-muted-foreground text-sm">{kpi.label}</div>
              </div>
              <div
                className={`ml-auto text-sm font-semibold ${
                  kpi.changeType === "positive"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {kpi.change}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Impressions & Clicks Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Impressions & Clicks (Last 7 Days)</CardTitle>
          <CardDescription>Track daily impressions and clicks.</CardDescription>
        </CardHeader>
        <CardContent style={{ height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data?.chartData || []}
              margin={{ top: 16, right: 24, left: 0, bottom: 0 }}
              onClick={(e: any) => {
                if (e && e.activeLabel) {
                  setDrilldown({
                    title: `Breakdown for ${e.activeLabel}`,
                    data: [
                      {
                        name: "Impressions",
                        value: e.activePayload?.[0]?.payload?.impressions,
                      },
                      {
                        name: "Clicks",
                        value: e.activePayload?.[0]?.payload?.clicks,
                      },
                      {
                        name: "Revenue",
                        value: e.activePayload?.[0]?.payload?.revenue,
                      },
                      {
                        name: "CTR",
                        value: e.activePayload?.[0]?.payload?.ctr + "%",
                      },
                      {
                        name: "Conversions",
                        value: e.activePayload?.[0]?.payload?.conversions,
                      },
                      {
                        name: "CPM",
                        value: `$${e.activePayload?.[0]?.payload?.cpm}`,
                      },
                    ],
                  });
                }
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="impressions"
                fill="#6366f1"
                name="Impressions"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="clicks"
                fill="#10b981"
                name="Clicks"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Revenue Trend Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue Trend</CardTitle>
          <CardDescription>Monitor daily revenue performance.</CardDescription>
        </CardHeader>
        <CardContent style={{ height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data?.chartData || []}
              margin={{ top: 16, right: 24, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#f59e42"
                strokeWidth={3}
                dot={false}
                name="Revenue"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* CTR Area Chart */}
      <Card>
        <CardHeader>
          <CardTitle>CTR Trend</CardTitle>
          <CardDescription>Click-through rate over time.</CardDescription>
        </CardHeader>
        <CardContent style={{ height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data?.chartData || []}
              margin={{ top: 16, right: 24, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorCtr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" />
              <YAxis />
              <CartesianGrid strokeDasharray="3 3" />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="ctr"
                stroke="#6366f1"
                fillOpacity={1}
                fill="url(#colorCtr)"
                name="CTR"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Campaign Status Pie Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Campaign Status Distribution</CardTitle>
          <CardDescription>Current status of all campaigns.</CardDescription>
        </CardHeader>
        <CardContent style={{ height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data?.campaignStatus || []}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#6366f1"
                label
                onClick={(_, idx) => {
                  setDrilldown({
                    title: `Campaigns: ${data.campaignStatus[idx].name}`,
                    data: [
                      { name: "Count", value: data.campaignStatus[idx].value },
                    ],
                  });
                }}
              >
                {(data?.campaignStatus || []).map((entry: any, idx: number) => (
                  <Cell
                    key={`cell-${idx}`}
                    fill={COLORS[idx % COLORS.length]}
                  />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top Campaigns Bar Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Top 5 Campaigns by Impressions</CardTitle>
          <CardDescription>
            Most viewed campaigns in the selected period.
          </CardDescription>
        </CardHeader>
        <CardContent style={{ height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data?.topCampaigns || []}
              layout="vertical"
              margin={{ top: 16, right: 24, left: 40, bottom: 0 }}
              onClick={(e: any) => {
                if (e && e.activeLabel) {
                  setDrilldown({
                    title: `Campaign: ${e.activeLabel}`,
                    data: [
                      {
                        name: "Impressions",
                        value: e.activePayload?.[0]?.payload?.impressions,
                      },
                    ],
                  });
                }
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" />
              <Tooltip />
              <Bar dataKey="impressions" fill="#6366f1" name="Impressions" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Drilldown Modal */}
      <DrilldownModal />
    </div>
  );
};

export default AdminAnalytics;
