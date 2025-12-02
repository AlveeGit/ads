// Admin Utilities Page
// Features:
// - Trigger workflow templates (batch cleanup, reset data, send notification)
// - View utility action log (results, status)
// - View notification center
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
  Wrench,
  PlayCircle,
  CheckCircle,
  XCircle,
  Bell,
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
  mockWorkflowTemplates,
  mockNotifications,
  mockUtilityActionLogs,
  WorkflowTemplate,
  Notification,
  UtilityActionLog,
} from "@utils/mockUtilities";

const Utilities: React.FC = () => {
  const [templates, setTemplates] = useState<WorkflowTemplate[]>(
    mockWorkflowTemplates
  );
  const [actionLogs, setActionLogs] = useState<UtilityActionLog[]>(
    mockUtilityActionLogs
  );
  const [notifications, setNotifications] =
    useState<Notification[]>(mockNotifications);
  const [loadingAction, setLoadingAction] = useState<string | null>(null);

  // Trigger a workflow action (mock async)
  const triggerWorkflow = (template: WorkflowTemplate, action: string) => {
    setLoadingAction(template.id + action);
    setTimeout(() => {
      const isSuccess = Math.random() > 0.15;
      const now = new Date().toISOString();
      const result: UtilityActionLog = {
        id: `log${Date.now()}`,
        templateId: template.id,
        action,
        timestamp: now,
        status: isSuccess ? "success" : "error",
        message: isSuccess
          ? `${action} completed successfully.`
          : `${action} failed: mock error.`,
      };
      setActionLogs((prev) => [result, ...prev]);
      setTemplates((prev) =>
        prev.map((t) =>
          t.id === template.id
            ? {
                ...t,
                lastRun: now,
                lastResult: result.status,
              }
            : t
        )
      );
      setLoadingAction(null);
    }, 1200);
  };

  // Columns for action log table
  const logColumns = [
    {
      name: "Workflow",
      selector: (row: UtilityActionLog) => {
        const t = templates.find((tpl) => tpl.id === row.templateId);
        return t ? t.name : row.templateId;
      },
      sortable: true,
      grow: 2,
    },
    {
      name: "Action",
      selector: (row: UtilityActionLog) => row.action,
      sortable: true,
    },
    {
      name: "Timestamp",
      selector: (row: UtilityActionLog) =>
        new Date(row.timestamp).toLocaleString(),
      sortable: true,
      grow: 2,
    },
    {
      name: "Status",
      selector: (row: UtilityActionLog) => row.status,
      cell: (row: UtilityActionLog) =>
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
      selector: (row: UtilityActionLog) => row.message,
      grow: 3,
    },
  ];

  // Columns for notification center
  const notificationColumns = [
    {
      name: "Type",
      selector: (row: Notification) => row.type,
      cell: (row: Notification) => {
        let color = "";
        if (row.type === "info") color = "text-blue-600";
        else if (row.type === "success") color = "text-green-600";
        else if (row.type === "warning") color = "text-yellow-600";
        else color = "text-red-600";
        return (
          <span
            className={
              color + " font-semibold capitalize flex items-center gap-1"
            }
          >
            <Bell className="w-4 h-4" />
            {row.type}
          </span>
        );
      },
      sortable: true,
    },
    {
      name: "Message",
      selector: (row: Notification) => row.message,
      grow: 3,
    },
    {
      name: "Status",
      selector: (row: Notification) => row.status,
      cell: (row: Notification) => (
        <span
          className={
            row.status === "unread"
              ? "text-yellow-600 font-semibold"
              : "text-muted-foreground"
          }
        >
          {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
        </span>
      ),
      sortable: true,
    },
    {
      name: "Timestamp",
      selector: (row: Notification) => new Date(row.timestamp).toLocaleString(),
      sortable: true,
      grow: 2,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Utilities Panel"
        description="Access workflow templates and notification center."
        icon={Wrench}
      />

      {/* Workflow Templates */}
      <Card>
        <CardHeader>
          <CardTitle>Workflow Templates</CardTitle>
          <CardDescription>
            Predefined utility workflows for system maintenance and admin tasks.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {templates.map((tpl) => (
              <div
                key={tpl.id}
                className="border rounded-lg p-4 flex flex-col gap-2 bg-accent"
              >
                <div className="flex items-center gap-2 mb-1">
                  <PlayCircle className="w-5 h-5 text-primary" />
                  <span className="font-semibold">{tpl.name}</span>
                </div>
                <div className="text-sm text-muted-foreground mb-2">
                  {tpl.description}
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-muted-foreground">Last run:</span>
                  <span>
                    {tpl.lastRun ? new Date(tpl.lastRun).toLocaleString() : "-"}
                  </span>
                  {tpl.lastResult && (
                    <span
                      className={
                        tpl.lastResult === "success"
                          ? "text-green-600 font-semibold"
                          : "text-red-600 font-semibold"
                      }
                    >
                      {tpl.lastResult.charAt(0).toUpperCase() +
                        tpl.lastResult.slice(1)}
                    </span>
                  )}
                </div>
                {tpl.actions.map((action) => (
                  <Button
                    key={action}
                    onClick={() => triggerWorkflow(tpl, action)}
                    disabled={!!loadingAction}
                    className="mt-2"
                  >
                    {loadingAction === tpl.id + action ? (
                      <Wrench className="w-4 h-4 animate-spin mr-1" />
                    ) : (
                      <PlayCircle className="w-4 h-4 mr-1" />
                    )}
                    {action}
                  </Button>
                ))}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Utility Action Log */}
      <Card>
        <CardHeader>
          <CardTitle>Utility Action Log</CardTitle>
          <CardDescription>
            Results of all triggered workflow templates.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTableWrapper
            columns={logColumns}
            data={actionLogs}
            title="Utility Action Log"
            description="History of workflow template results."
            icon={List}
            pagination
          />
        </CardContent>
      </Card>

      {/* Notification Center */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Center</CardTitle>
          <CardDescription>System and admin notifications.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTableWrapper
            columns={notificationColumns}
            data={notifications}
            title="Notification Center"
            description="All system and admin notifications."
            icon={Bell}
            pagination
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default Utilities;
