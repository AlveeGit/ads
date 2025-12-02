// Admin Testing Page
// Features:
// - Trigger test simulations (rides, impressions, bonuses)
// - View test event log (results, status)
// - Uses mock data, ready for API integration
// - Consistent with admin UI/UX patterns
//
// Author: AI-generated, 2024-06
//
// To connect to real API, replace mock data imports and update handlers.
//
// ---

import React, { useState } from "react";
import {
  RefreshCw,
  PlayCircle,
  CheckCircle,
  XCircle,
  List,
} from "lucide-react";
import PageHeader from "@components/ui/PageHeader";
import DataTableWrapper from "@components/ui/DataTableWrapper";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@components/ui/Card";
import { Button } from "@components/ui/Button";
import {
  mockTestSimulations,
  mockTestEventLogs,
  TestSimulation,
  TestEventLog,
} from "@utils/mockTesting";

const Testing: React.FC = () => {
  const [simulations, setSimulations] =
    useState<TestSimulation[]>(mockTestSimulations);
  const [eventLogs, setEventLogs] = useState<TestEventLog[]>(mockTestEventLogs);
  const [loadingSim, setLoadingSim] = useState<string | null>(null);

  // Trigger a test simulation (mock async)
  const triggerSimulation = (sim: TestSimulation) => {
    setLoadingSim(sim.id);
    setTimeout(() => {
      const isSuccess = Math.random() > 0.2;
      const now = new Date().toISOString();
      const result: TestEventLog = {
        id: `log${Date.now()}`,
        simulationType: sim.type,
        timestamp: now,
        status: isSuccess ? "success" : "error",
        message: isSuccess
          ? `Test ${sim.type} simulation completed successfully.`
          : `Test ${sim.type} simulation failed: mock error.`,
      };
      setEventLogs((prev) => [result, ...prev]);
      setSimulations((prev) =>
        prev.map((s) =>
          s.id === sim.id
            ? {
                ...s,
                lastRun: now,
                lastResult: result.status,
              }
            : s
        )
      );
      setLoadingSim(null);
    }, 1200);
  };

  // Columns for event log table
  const logColumns = [
    {
      name: "Type",
      selector: (row: TestEventLog) => row.simulationType,
      cell: (row: TestEventLog) => (
        <span className="capitalize">{row.simulationType}</span>
      ),
      sortable: true,
    },
    {
      name: "Timestamp",
      selector: (row: TestEventLog) => new Date(row.timestamp).toLocaleString(),
      sortable: true,
      grow: 2,
    },
    {
      name: "Status",
      selector: (row: TestEventLog) => row.status,
      cell: (row: TestEventLog) =>
        row.status === "success" ? (
          <span className="text-green-600 font-semibold flex items-center gap-1">
            <CheckCircle className="w-4 h-4" /> Success
          </span>
        ) : (
          <span className="text-red-600 font-semibold flex items-center gap-1">
            <XCircle className="w-4 h-4" /> Error
          </span>
        ),
      sortable: true,
    },
    {
      name: "Message",
      selector: (row: TestEventLog) => row.message,
      grow: 3,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Testing & QA"
        description="Trigger test simulations and review event logs for QA."
        icon={RefreshCw}
      />

      {/* Test Simulations */}
      <Card>
        <CardHeader>
          <CardTitle>Test Simulations</CardTitle>
          <CardDescription>
            Trigger test events to validate system logic (rides, impressions,
            bonuses).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {simulations.map((sim) => (
              <div
                key={sim.id}
                className="border rounded-lg p-4 flex flex-col gap-2 bg-accent"
              >
                <div className="flex items-center gap-2 mb-1">
                  <PlayCircle className="w-5 h-5 text-primary" />
                  <span className="font-semibold capitalize">{sim.type}</span>
                </div>
                <div className="text-sm text-muted-foreground mb-2">
                  {sim.description}
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-muted-foreground">Last run:</span>
                  <span>
                    {sim.lastRun ? new Date(sim.lastRun).toLocaleString() : "-"}
                  </span>
                  {sim.lastResult && (
                    <span
                      className={
                        sim.lastResult === "success"
                          ? "text-green-600 font-semibold"
                          : "text-red-600 font-semibold"
                      }
                    >
                      {sim.lastResult.charAt(0).toUpperCase() +
                        sim.lastResult.slice(1)}
                    </span>
                  )}
                </div>
                <Button
                  onClick={() => triggerSimulation(sim)}
                  disabled={!!loadingSim}
                  className="mt-2"
                >
                  {loadingSim === sim.id ? (
                    <RefreshCw className="w-4 h-4 animate-spin mr-1" />
                  ) : (
                    <PlayCircle className="w-4 h-4 mr-1" />
                  )}
                  Trigger
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Test Event Log */}
      <Card>
        <CardHeader>
          <CardTitle>Test Event Log</CardTitle>
          <CardDescription>
            Results of all triggered test simulations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTableWrapper
            columns={logColumns}
            data={eventLogs}
            title="Test Event Log"
            description="History of test simulation results."
            icon={List}
            pagination
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default Testing;
