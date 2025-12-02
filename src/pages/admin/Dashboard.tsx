import React from "react";
import { useI18n } from "@contexts/I18nContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/Card";
import { Button } from "@components/ui/Button";
import {
  Users,
  
  TrendingUp,
  AlertTriangle,
  Activity,
  DollarSign,
  Eye,
  MousePointer,
} from "lucide-react";

const AdminDashboard: React.FC = () => {
  const { t } = useI18n();

  // Mock data - in real app this would come from API
  const stats = [
    {
      title: "Total Users",
      value: "1,234",
      change: "+12%",
      changeType: "positive" as const,
      icon: Users,
    },
    {
      title: "Active Campaigns",
      value: "89",
      change: "+5%",
      changeType: "positive" as const,
      icon: Users,
    },
    {
      title: "Total Impressions",
      value: "2.4M",
      change: "+18%",
      changeType: "positive" as const,
      icon: Eye,
    },
    {
      title: "Total Clicks",
      value: "156K",
      change: "+8%",
      changeType: "positive" as const,
      icon: MousePointer,
    },
    {
      title: "Revenue",
      value: "$45.2K",
      change: "+23%",
      changeType: "positive" as const,
      icon: DollarSign,
    },
    {
      title: "CTR",
      value: "6.5%",
      change: "+2%",
      changeType: "positive" as const,
      icon: TrendingUp,
    },
  ];

  const recentActivity = [
    {
      id: 1,
      type: "campaign_created",
      message:
        'New campaign "Summer Sale 2024" created by advertiser@example.com',
      time: "2 minutes ago",
    },
    {
      id: 2,
      type: "campaign_approved",
      message: 'Campaign "Spring Collection" approved by admin',
      time: "15 minutes ago",
    },
    {
      id: 3,
      type: "user_registered",
      message: "New advertiser registered: john.doe@example.com",
      time: "1 hour ago",
    },
    {
      id: 4,
      type: "media_uploaded",
      message: 'New media uploaded for campaign "Tech Launch"',
      time: "2 hours ago",
    },
  ];

  const systemAlerts = [
    {
      id: 1,
      type: "warning",
      message: "High CPU usage detected on server-01",
      time: "5 minutes ago",
    },
    {
      id: 2,
      type: "info",
      message: "Scheduled maintenance in 2 hours",
      time: "1 hour ago",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {t("admin.title")}
          </h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your platform today.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Activity className="mr-2 h-4 w-4" />
            System Status
          </Button>
          <Button>
            <TrendingUp className="mr-2 h-4 w-4" />
            View Reports
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p
                  className={`text-xs ${
                    stat.changeType === "positive"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest actions across the platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground">
                      {activity.message}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="mr-2 h-4 w-4 text-yellow-500" />
              System Alerts
            </CardTitle>
            <CardDescription>Current system status and alerts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {systemAlerts.map((alert) => (
                <div key={alert.id} className="flex items-start space-x-3">
                  <div
                    className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                      alert.type === "warning" ? "bg-yellow-500" : "bg-blue-500"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">
                      {alert.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" className="w-full mt-4">
              View All Alerts
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common administrative tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-20 flex-col">
              <Users className="h-6 w-6 mb-2" />
              <span>User Management</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Users className="h-6 w-6 mb-2" />
              <span>Campaign Approval</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <TrendingUp className="h-6 w-6 mb-2" />
              <span>Analytics</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Activity className="h-6 w-6 mb-2" />
              <span>System Monitor</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;
