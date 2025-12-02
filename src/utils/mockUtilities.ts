export interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  actions: string[];
  lastRun?: string;
  lastResult?: string;
}

export interface Notification {
  id: string;
  type: "info" | "warning" | "error" | "success";
  message: string;
  status: "unread" | "read";
  timestamp: string;
}

export interface UtilityActionLog {
  id: string;
  templateId: string;
  action: string;
  timestamp: string;
  status: "success" | "error";
  message: string;
}

export const mockWorkflowTemplates: WorkflowTemplate[] = [
  {
    id: "wf1",
    name: "Batch Media Cleanup",
    description: "Remove all rejected and flagged media in the system.",
    actions: ["Cleanup Media"],
  },
  {
    id: "wf2",
    name: "Reset Demo Data",
    description:
      "Restore demo campaigns, users, and analytics to default state.",
    actions: ["Reset Data"],
  },
  {
    id: "wf3",
    name: "Send System Notification",
    description: "Broadcast a test notification to all admins.",
    actions: ["Send Notification"],
  },
];

export const mockNotifications: Notification[] = [
  {
    id: "n1",
    type: "info",
    message: "System maintenance scheduled for June 10th, 2am-4am.",
    status: "unread",
    timestamp: "2024-06-05T09:00:00Z",
  },
  {
    id: "n2",
    type: "success",
    message: "All flagged media have been reviewed.",
    status: "read",
    timestamp: "2024-06-04T15:30:00Z",
  },
  {
    id: "n3",
    type: "warning",
    message: "High error rate detected in bonus payout simulation.",
    status: "unread",
    timestamp: "2024-06-03T18:10:00Z",
  },
];

export const mockUtilityActionLogs: UtilityActionLog[] = [
  {
    id: "log1",
    templateId: "wf1",
    action: "Cleanup Media",
    timestamp: "2024-06-01T10:00:00Z",
    status: "success",
    message: "Batch media cleanup completed successfully.",
  },
  {
    id: "log2",
    templateId: "wf2",
    action: "Reset Data",
    timestamp: "2024-06-01T11:00:00Z",
    status: "success",
    message: "Demo data reset to default state.",
  },
  {
    id: "log3",
    templateId: "wf3",
    action: "Send Notification",
    timestamp: "2024-06-01T12:00:00Z",
    status: "error",
    message: "Failed to send notification: mock error.",
  },
];
