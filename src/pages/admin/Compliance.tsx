// Admin Compliance Page
// Features:
// - Consent Log Viewer (GDPR, marketing, analytics)
// - Override Requests (approve/reject with modal)
// - Audit Log Viewer (modal)
// - Uses mock data, ready for API integration
// - Consistent with admin UI/UX patterns
//
// Author: AI-generated, 2024-06
//
// To connect to real API, replace mock data imports and update handlers.
//
// ---

import React, { useState } from "react";
import { Shield, FileText, CheckCircle, XCircle } from "lucide-react";
import PageHeader from "@components/ui/PageHeader";
import DataTableWrapper from "@components/ui/DataTableWrapper";
import ConfirmationModal from "@components/ui/ConfirmationModal";
import AuditLogModal from "@components/ui/AuditLogModal";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@components/ui/Card";
import {
  mockConsentLogs,
  mockOverrideRequests,
  ConsentLog,
  OverrideRequest,
} from "@utils/mockCompliance";
import { mockUserAuditLogs } from "@utils/mockUsers";
import { Button } from "@components/ui/Button";

const Compliance: React.FC = () => {
  // State for override request actions
  const [selectedRequest, setSelectedRequest] =
    useState<OverrideRequest | null>(null);
  const [actionType, setActionType] = useState<"approve" | "reject" | null>(
    null
  );
  const [showAuditLog, setShowAuditLog] = useState(false);
  const [overrideRequests, setOverrideRequests] =
    useState<OverrideRequest[]>(mockOverrideRequests);

  // Consent Log columns
  const consentColumns = [
    {
      name: "User",
      selector: (row: ConsentLog) => row.userEmail,
      sortable: true,
      grow: 2,
    },
    {
      name: "Consent Type",
      selector: (row: ConsentLog) => row.consentType,
      sortable: true,
    },
    {
      name: "Status",
      selector: (row: ConsentLog) => row.status,
      cell: (row: ConsentLog) => (
        <span
          className={
            row.status === "granted"
              ? "text-green-600 font-semibold"
              : "text-red-600 font-semibold"
          }
        >
          {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
        </span>
      ),
      sortable: true,
    },
    {
      name: "Timestamp",
      selector: (row: ConsentLog) => new Date(row.timestamp).toLocaleString(),
      sortable: true,
      grow: 2,
    },
    {
      name: "Details",
      selector: (row: ConsentLog) => row.details || "-",
      grow: 2,
    },
  ];

  // Override Requests columns
  const overrideColumns = [
    {
      name: "User",
      selector: (row: OverrideRequest) => row.userEmail,
      sortable: true,
      grow: 2,
    },
    {
      name: "Request Type",
      selector: (row: OverrideRequest) => row.requestType,
      sortable: true,
    },
    {
      name: "Status",
      selector: (row: OverrideRequest) => row.status,
      cell: (row: OverrideRequest) => {
        let color = "";
        if (row.status === "pending") color = "text-yellow-600";
        else if (row.status === "approved") color = "text-green-600";
        else color = "text-red-600";
        return (
          <span className={color + " font-semibold"}>
            {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
          </span>
        );
      },
      sortable: true,
    },
    {
      name: "Requested At",
      selector: (row: OverrideRequest) =>
        new Date(row.requestedAt).toLocaleString(),
      sortable: true,
      grow: 2,
    },
    {
      name: "Reviewed By",
      selector: (row: OverrideRequest) => row.reviewer || "-",
    },
    {
      name: "Reason",
      selector: (row: OverrideRequest) => row.reason || "-",
      grow: 2,
    },
    {
      name: "Actions",
      cell: (row: OverrideRequest) =>
        row.status === "pending" ? (
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setSelectedRequest(row);
                setActionType("approve");
              }}
            >
              <CheckCircle className="w-4 h-4 mr-1 text-green-600" /> Approve
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => {
                setSelectedRequest(row);
                setActionType("reject");
              }}
            >
              <XCircle className="w-4 h-4 mr-1" /> Reject
            </Button>
          </div>
        ) : (
          <span className="text-muted-foreground">-</span>
        ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  // Handle approve/reject
  const handleConfirmAction = () => {
    if (!selectedRequest || !actionType) return;
    setOverrideRequests((prev) =>
      prev.map((req) =>
        req.id === selectedRequest.id
          ? {
              ...req,
              status: actionType === "approve" ? "approved" : "rejected",
              reviewedAt: new Date().toISOString(),
              reviewer: "admin@example.com",
            }
          : req
      )
    );
    setSelectedRequest(null);
    setActionType(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Compliance & GDPR"
        description="Audit consent logs, manage override requests, and review compliance activity."
        icon={Shield}
        actions={
          <Button variant="outline" onClick={() => setShowAuditLog(true)}>
            <FileText className="w-4 h-4 mr-1" /> View Audit Log
          </Button>
        }
      />

      {/* Consent Log Viewer */}
      <Card>
        <CardHeader>
          <CardTitle>Consent Log</CardTitle>
          <CardDescription>
            All user consent events (GDPR, marketing, analytics, etc.)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTableWrapper
            columns={consentColumns}
            data={mockConsentLogs}
            title="Consent Log"
            description="User consent events and status."
            icon={Shield}
            pagination
          />
        </CardContent>
      </Card>

      {/* Override Requests */}
      <Card>
        <CardHeader>
          <CardTitle>Override Requests</CardTitle>
          <CardDescription>
            User-initiated GDPR override requests (data deletion, access,
            consent override).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTableWrapper
            columns={overrideColumns}
            data={overrideRequests}
            title="Override Requests"
            description="Pending and processed override requests."
            icon={FileText}
            pagination
          />
        </CardContent>
      </Card>

      {/* Confirmation Modal for Approve/Reject */}
      <ConfirmationModal
        isOpen={!!selectedRequest && !!actionType}
        onClose={() => {
          setSelectedRequest(null);
          setActionType(null);
        }}
        title={actionType === "approve" ? "Approve Request" : "Reject Request"}
        message={`Are you sure you want to ${actionType} this override request for user "${selectedRequest?.userEmail}"?`}
        confirmLabel={actionType === "approve" ? "Approve" : "Reject"}
        confirmVariant={actionType === "approve" ? "default" : "destructive"}
        confirmIcon={actionType === "approve" ? CheckCircle : XCircle}
        onConfirm={handleConfirmAction}
      />

      {/* Audit Log Modal */}
      <AuditLogModal
        isOpen={showAuditLog}
        onClose={() => setShowAuditLog(false)}
        title="Compliance Audit Log"
        logs={mockUserAuditLogs}
      />
    </div>
  );
};

export default Compliance;
