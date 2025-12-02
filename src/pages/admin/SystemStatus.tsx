import React, { useEffect, useRef, useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@components/ui/Card";
import {
  CheckCircle,
  XCircle,
  RefreshCw,
  Database,
  Cloud,
  Server,
  Shield,
  AlertTriangle,
  Clock,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";

// Mocked API fetch function (replace with real API call)
async function fetchSystemStatus() {
  // Simulate network delay
  await new Promise((r) => setTimeout(r, 600));
  // Return mock data
  return {
    services: [
      {
        name: "API Gateway",
        icon: Server,
        status: "operational",
        lastChecked: new Date().toISOString(),
        uptime: "99.99%",
      },
      {
        name: "Database",
        icon: Database,
        status: "operational",
        lastChecked: new Date().toISOString(),
        uptime: "99.97%",
      },
      {
        name: "Auth Service",
        icon: Shield,
        status: Math.random() < 0.1 ? "down" : "operational", // Randomly simulate down
        lastChecked: new Date().toISOString(),
        uptime: "99.90%",
      },
      {
        name: "Storage (S3)",
        icon: Cloud,
        status: "operational",
        lastChecked: new Date().toISOString(),
        uptime: "100.00%",
      },
      {
        name: "Realtime Engine",
        icon: RefreshCw,
        status: Math.random() < 0.2 ? "degraded" : "operational", // Randomly simulate degraded
        lastChecked: new Date().toISOString(),
        uptime: "98.50%",
      },
    ],
    incidents: [
      {
        id: 1,
        time: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        service: "Realtime Engine",
        type: "outage",
        status: "resolved",
        message: "Realtime Engine outage resolved after 12 minutes downtime.",
      },
      {
        id: 2,
        time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        service: "Auth Service",
        type: "degraded",
        status: "monitoring",
        message: "Auth Service response times elevated. Monitoring ongoing.",
      },
    ],
  };
}

const statusColors = {
  operational: "text-green-600",
  degraded: "text-yellow-600",
  down: "text-red-600",
};
const statusIcons = {
  operational: CheckCircle,
  degraded: AlertTriangle,
  down: XCircle,
};

const AUTO_REFRESH_INTERVAL = 30000; // 30 seconds

const SystemStatus: React.FC = () => {
  const [services, setServices] = useState<any[]>([]);
  const [incidents, setIncidents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const prevServicesRef = useRef<any[]>([]);
  const [banner, setBanner] = useState<string | null>(null);

  // Fetch status (with notification on change)
  const fetchStatus = async (showLoading = true) => {
    if (showLoading) setLoading(true);
    setError(null);
    try {
      const data = await fetchSystemStatus();
      // Detect status changes for notifications
      if (prevServicesRef.current.length > 0) {
        data.services.forEach((svc: any, idx: number) => {
          const prev = prevServicesRef.current.find((s) => s.name === svc.name);
          if (prev && prev.status !== svc.status) {
            toast.custom((t) => (
              <div
                className={`bg-background border px-4 py-3 rounded shadow flex items-center gap-3 ${
                  statusColors[svc.status as keyof typeof statusColors]
                }`}
                style={{ minWidth: 260 }}
              >
                {React.createElement(
                  statusIcons[svc.status as keyof typeof statusIcons],
                  { className: "w-5 h-5" }
                )}
                <div>
                  <div className="font-semibold">
                    {svc.name} is now{" "}
                    {svc.status.charAt(0).toUpperCase() + svc.status.slice(1)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(svc.lastChecked).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ));
          }
        });
      }
      setServices(data.services);
      setIncidents(data.incidents);
      setLastUpdated(new Date());
      prevServicesRef.current = data.services;
      // Banner if any service is not operational
      const anyDown = data.services.some((s: any) => s.status === "down");
      const anyDegraded = data.services.some(
        (s: any) => s.status === "degraded"
      );
      if (anyDown)
        setBanner(
          "One or more services are DOWN. Immediate attention required."
        );
      else if (anyDegraded) setBanner("Some services are experiencing issues.");
      else setBanner(null);
    } catch (e: any) {
      setError("Failed to fetch system status.");
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch and auto-refresh
  useEffect(() => {
    fetchStatus();
    const interval = setInterval(
      () => fetchStatus(false),
      AUTO_REFRESH_INTERVAL
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {banner && (
        <div className="bg-red-100 border border-red-300 text-red-800 rounded p-3 flex items-center gap-2 font-semibold">
          <AlertTriangle className="w-5 h-5" /> {banner}
        </div>
      )}
      <Card>
        <CardHeader>
          <CardTitle>System Status</CardTitle>
          <CardDescription>
            Live status of all core services and infrastructure.
          </CardDescription>
          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
            <Clock className="w-4 h-4" />
            Last updated: {lastUpdated ? lastUpdated.toLocaleTimeString() : "-"}
            {loading && <Loader2 className="w-4 h-4 animate-spin ml-2" />}
            <button
              className="ml-4 underline text-primary"
              onClick={() => fetchStatus()}
              disabled={loading}
              title="Refresh now"
            >
              Refresh
            </button>
          </div>
        </CardHeader>
        <CardContent>
          {error ? (
            <div className="text-red-600 text-center py-8">{error}</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((svc) => {
                const Icon = svc.icon;
                const StatusIcon =
                  statusIcons[svc.status as keyof typeof statusIcons];
                return (
                  <div
                    key={svc.name}
                    className="flex items-center gap-4 p-4 border rounded-lg bg-accent"
                  >
                    <div className="bg-background rounded-full p-3 border">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-lg">{svc.name}</div>
                      <div className="text-muted-foreground text-xs flex items-center gap-2">
                        <Clock className="w-3 h-3 mr-1" />
                        Last checked:{" "}
                        {new Date(svc.lastChecked).toLocaleString()}
                      </div>
                      <div className="text-muted-foreground text-xs">
                        Uptime: {svc.uptime}
                      </div>
                    </div>
                    <div
                      className={`flex items-center gap-1 font-semibold ${
                        statusColors[svc.status as keyof typeof statusColors]
                      }`}
                    >
                      <StatusIcon className="w-5 h-5" />
                      {svc.status.charAt(0).toUpperCase() + svc.status.slice(1)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Incidents</CardTitle>
          <CardDescription>
            History of outages, degradations, and maintenance.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="divide-y">
            {incidents.length === 0 ? (
              <div className="text-muted-foreground text-center py-8">
                No recent incidents.
              </div>
            ) : (
              incidents.map((incident) => (
                <div key={incident.id} className="py-4 flex items-start gap-4">
                  <div className="pt-1">
                    {incident.type === "outage" ? (
                      <XCircle className="w-6 h-6 text-red-600" />
                    ) : (
                      <AlertTriangle className="w-6 h-6 text-yellow-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">
                      {incident.service}{" "}
                      <span className="text-xs font-normal text-muted-foreground">
                        ({incident.type})
                      </span>
                    </div>
                    <div className="text-muted-foreground text-xs mb-1">
                      {new Date(incident.time).toLocaleString()}
                    </div>
                    <div className="text-sm">{incident.message}</div>
                    <div className="mt-1 text-xs">
                      Status:{" "}
                      {incident.status.charAt(0).toUpperCase() +
                        incident.status.slice(1)}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SystemStatus;
