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
  TrendingUp,
  Eye,
  MousePointer,
  DollarSign,
  Plus,
  BarChart3,
  Image,
  QrCode,
} from "lucide-react";

const AdvertiserDashboard: React.FC = () => {
  const { t } = useI18n();

  // Mock data - in real app this would come from API
  const stats = [
    {
      title: "Active Campaigns",
      value: "12",
      change: "+2",
      changeType: "positive" as const,
      icon: TrendingUp,
    },
    {
      title: "Total Impressions",
      value: "45.2K",
      change: "+15%",
      changeType: "positive" as const,
      icon: Eye,
    },
    {
      title: "Total Clicks",
      value: "2.8K",
      change: "+8%",
      changeType: "positive" as const,
      icon: MousePointer,
    },
    {
      title: "CTR",
      value: "6.2%",
      change: "+1.2%",
      changeType: "positive" as const,
      icon: TrendingUp,
    },
    {
      title: "Spent",
      value: "$1,245",
      change: "+12%",
      changeType: "positive" as const,
      icon: DollarSign,
    },
    {
      title: "Revenue",
      value: "$3,890",
      change: "+23%",
      changeType: "positive" as const,
      icon: DollarSign,
    },
  ];

  const recentCampaigns = [
    {
      id: 1,
      name: "Summer Sale 2024",
      status: "live",
      impressions: "12.5K",
      clicks: "890",
      ctr: "7.1%",
      spent: "$245",
    },
    {
      id: 2,
      name: "Spring Collection",
      status: "pending_approval",
      impressions: "0",
      clicks: "0",
      ctr: "0%",
      spent: "$0",
    },
    {
      id: 3,
      name: "Tech Launch",
      status: "live",
      impressions: "8.2K",
      clicks: "456",
      ctr: "5.6%",
      spent: "$180",
    },
  ];

  const quickActions = [
    {
      title: "Create Campaign",
      description: "Start a new advertising campaign",
      icon: Plus,
      href: "/advertiser/campaigns/create",
      color: "bg-blue-500",
    },
    {
      title: "Upload Media",
      description: "Add new images or videos",
      icon: Image,
      href: "/advertiser/media",
      color: "bg-green-500",
    },
    {
      title: "View Analytics",
      description: "Check your campaign performance",
      icon: BarChart3,
      href: "/advertiser/analytics",
      color: "bg-purple-500",
    },
    {
      title: "QR Manager",
      description: "Manage your QR codes",
      icon: QrCode,
      href: "/advertiser/qr",
      color: "bg-orange-500",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live":
        return "bg-green-500";
      case "pending_approval":
        return "bg-yellow-500";
      case "draft":
        return "bg-gray-500";
      case "expired":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "live":
        return "Live";
      case "pending_approval":
        return "Pending";
      case "draft":
        return "Draft";
      case "expired":
        return "Expired";
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {t("dashboard.title")}
          </h1>
          <p className="text-muted-foreground">
            {t("dashboard.welcome")}! Here's an overview of your campaigns and
            performance.
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Campaign
        </Button>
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
                  {stat.change} from last week
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Recent Campaigns */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Campaigns</CardTitle>
            <CardDescription>Your latest campaign performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentCampaigns.map((campaign) => (
                <div
                  key={campaign.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-3 h-3 rounded-full ${getStatusColor(
                        campaign.status
                      )}`}
                    />
                    <div>
                      <h4 className="font-medium">{campaign.name}</h4>
                      <p className="text-sm text-muted-foreground capitalize">
                        {getStatusText(campaign.status)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6 text-sm">
                    <div>
                      <p className="font-medium">{campaign.impressions}</p>
                      <p className="text-muted-foreground">Impressions</p>
                    </div>
                    <div>
                      <p className="font-medium">{campaign.clicks}</p>
                      <p className="text-muted-foreground">Clicks</p>
                    </div>
                    <div>
                      <p className="font-medium">{campaign.ctr}</p>
                      <p className="text-muted-foreground">CTR</p>
                    </div>
                    <div>
                      <p className="font-medium">{campaign.spent}</p>
                      <p className="text-muted-foreground">Spent</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" className="w-full mt-4">
              View All Campaigns
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Button
                    key={action.title}
                    variant="outline"
                    className="w-full justify-start h-auto p-3"
                  >
                    <div
                      className={`w-8 h-8 rounded-lg ${action.color} flex items-center justify-center mr-3`}
                    >
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium">{action.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {action.description}
                      </div>
                    </div>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Chart Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Overview</CardTitle>
          <CardDescription>
            Your campaign performance over the last 30 days
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">
                Chart will be displayed here
              </p>
              <p className="text-sm text-muted-foreground">
                Using Recharts library
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdvertiserDashboard;
