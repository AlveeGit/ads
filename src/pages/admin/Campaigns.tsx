import React, { useState } from "react";
import { TableColumn } from "react-data-table-component";
import { Users, Check, X, Eye, Copy, Plus, Edit } from "lucide-react";
import {
  mockCampaigns,
  Campaign,
  CampaignStatus,
  mockCampaignAuditLogs,
} from "@utils/mockCampaigns";
import BaseAdminPage, { DetailField } from "@components/admin/BaseAdminPage";
import { useAdminPage } from "@hooks/useAdminPage";
import StatusBadge from "@components/ui/StatusBadge";
import ActionDropdown from "@components/ui/ActionDropdown";
import CampaignForm from "@components/CampaignForm";
import toast from "react-hot-toast";
import ConfirmationModal from "@components/ui/ConfirmationModal";

const statusColors: Record<string, string> = {
  pending_approval: "bg-yellow-100 text-yellow-800 border-yellow-300",
  approved: "bg-green-100 text-green-800 border-green-300",
  rejected: "bg-red-100 text-red-800 border-red-300",
  draft: "bg-gray-100 text-gray-800 border-gray-300",
  live: "bg-blue-100 text-blue-800 border-blue-300",
  expired: "bg-gray-200 text-gray-500 border-gray-300",
};

const statusOptions = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending_approval" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
  { label: "Draft", value: "draft" },
  { label: "Live", value: "live" },
  { label: "Expired", value: "expired" },
];

// Simulate async mock API with loading/error
function mockApi<T>(result: T, errorRate = 0.15, delay = 700): Promise<T> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < errorRate) {
        reject(new Error("Mock API error. Please try again."));
      } else {
        resolve(result);
      }
    }, delay);
  });
}

const AdminCampaigns: React.FC = () => {
  const [showForm, setShowForm] = useState<{
    mode: "create" | "edit";
    campaign?: Campaign;
  } | null>(null);
  const [copiedEmailId, setCopiedEmailId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showRejectModal, setShowRejectModal] = useState<{
    campaign?: Campaign;
    ids?: string[];
  } | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [rejectError, setRejectError] = useState("");

  // --- useAdminPage with mock API integration ---
  const {
    data: campaigns,
    filteredData,
    search,
    setSearch,
    statusFilterValue,
    setStatusFilterValue,
    selectedIds,
    setSelectedIds,
    selectedItem,
    setSelectedItem,
    showAudit,
    setShowAudit,
    confirmation,
    showConfirmation,
    closeConfirmation,
    updateItem,
    addItem,
  } = useAdminPage<Campaign>({
    initialData: mockCampaigns,
    searchFields: ["name", "advertiser"],
    statusFilter: {
      field: "status",
      options: statusOptions,
    },
    onBulkAction: async (action, ids) => {
      setLoading(true);
      setError(null);
      try {
        if (action === "approve") {
          await mockApi(true);
          ids.forEach((id) =>
            updateItem(id, { status: "approved" as CampaignStatus })
          );
          toast.success(`Approved ${ids.length} campaign(s)`);
        } else if (action === "reject") {
          setShowRejectModal({ ids });
        }
      } catch (e: any) {
        setError(e.message);
        toast.error(e.message);
      } finally {
        setLoading(false);
      }
    },
    onItemAction: async (action, campaign) => {
      setLoading(true);
      setError(null);
      try {
        if (action === "approve") {
          await mockApi(true);
          updateItem(campaign.id, { status: "approved" as CampaignStatus });
          toast.success("Campaign approved");
        } else if (action === "reject") {
          setShowRejectModal({ campaign });
        } else if (action === "view") {
          setSelectedItem(campaign);
        } else if (action === "edit") {
          setShowForm({ mode: "edit", campaign });
        }
      } catch (e: any) {
        setError(e.message);
        toast.error(e.message);
      } finally {
        setLoading(false);
      }
    },
  });

  // --- Rejection Modal Logic ---
  const handleRejectConfirm = async () => {
    if (!rejectReason.trim() || rejectReason.length < 5) {
      setRejectError("Please provide a valid reason (min 5 characters).");
      return;
    }
    setLoading(true);
    setRejectError("");
    setError(null);
    try {
      await mockApi(true);
      if (showRejectModal?.campaign) {
        updateItem(showRejectModal.campaign.id, {
          status: "rejected" as CampaignStatus,
          rejectReason,
        });
        toast.success("Campaign rejected");
      } else if (showRejectModal?.ids) {
        showRejectModal.ids.forEach((id) =>
          updateItem(id, { status: "rejected" as CampaignStatus, rejectReason })
        );
        toast.success(`Rejected ${showRejectModal.ids.length} campaign(s)`);
      }
      setShowRejectModal(null);
      setRejectReason("");
    } catch (e: any) {
      setError(e.message);
      toast.error(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyEmail = (id: string, email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmailId(id);
    setTimeout(() => setCopiedEmailId(null), 1200);
  };

  const handleCreateCampaign = (
    values: Omit<Campaign, "id" | "createdAt" | "status">
  ) => {
    const newCampaign: Campaign = {
      ...values,
      id: Date.now().toString(),
      status: "draft",
      createdAt: new Date().toISOString(),
    };
    addItem(newCampaign);
    setShowForm(null);
    toast.success("Campaign created");
  };

  const handleEditCampaign = (
    values: Omit<Campaign, "id" | "createdAt" | "status">
  ) => {
    if (showForm?.campaign) {
      updateItem(showForm.campaign.id, values);
      setShowForm(null);
      toast.success("Campaign updated");
    }
  };

  const columns: TableColumn<Campaign>[] = [
    {
      name: "Name",
      selector: (row) => row.name,
      sortable: true,
      cell: (row) => (
        <span
          className="font-medium underline cursor-pointer"
          onClick={() => setSelectedItem(row)}
        >
          {row.name}
        </span>
      ),
      grow: 2,
      width: "150px",
    },
    {
      name: "Advertiser",
      selector: (row) => row.advertiser,
      sortable: true,
      cell: (row) => (
        <span className="flex items-center gap-1" title={row.advertiser}>
          {row.advertiser}
          <button
            type="button"
            className="ml-1 p-1 rounded hover:bg-accent focus:outline-none"
            onClick={() => handleCopyEmail(row.id, row.advertiser)}
            aria-label="Copy email"
          >
            <Copy className="w-4 h-4" />
          </button>
          {copiedEmailId === row.id && (
            <span className="ml-1 text-xs text-green-600">Copied!</span>
          )}
        </span>
      ),
      grow: 2,
      width: "250px",
    },
    {
      name: "Targeting",
      cell: (row) => (
        <div className="flex flex-wrap gap-1">
          <span
            className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-0.5 rounded-full"
            title={`Geo: ${row.targeting.geo}`}
          >
            {row.targeting.geo}
          </span>
          <span
            className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded-full"
            title={`Lang: ${row.targeting.language}`}
          >
            {row.targeting.language}
          </span>
          <span
            className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-0.5 rounded-full"
            title={`Vehicle: ${row.targeting.vehicleType}`}
          >
            {row.targeting.vehicleType}
          </span>
          <span
            className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-0.5 rounded-full"
            title={`Time: ${row.targeting.time}`}
          >
            {row.targeting.time}
          </span>
        </div>
      ),
      sortable: false,
      grow: 2,
      width: "350px",
    },
    {
      name: "Budget",
      selector: (row) => row.budget,
      sortable: true,
      cell: (row) => `$${row.budget.toLocaleString()}`,
    },
    {
      name: "Duration",
      selector: (row) => row.duration,
      sortable: true,
      cell: (row) => <span title={row.duration}>{row.duration}</span>,
      grow: 2,
      width: "220px",
    },
    {
      name: "Media",
      cell: (row) => (
        <img
          src={row.mediaUrl}
          alt={row.name}
          className="w-20 h-10 object-cover rounded shadow border"
        />
      ),
      sortable: false,
    },
    {
      name: "Created",
      selector: (row) => row.createdAt,
      sortable: true,
      cell: (row) => new Date(row.createdAt).toLocaleDateString(),
    },
    {
      name: "Status",
      selector: (row) => row.status,
      sortable: true,
      cell: (row) => (
        <StatusBadge
          status={row.status}
          colors={statusColors}
          className="w-full text-center"
        />
      ),
      width: "140px",
    },
    {
      name: "",
      cell: (row) => (
        <ActionDropdown
          actions={[
            {
              label: "Edit",
              icon: Edit,
              onClick: () => setShowForm({ mode: "edit", campaign: row }),
            },
            ...(row.status === "pending_approval"
              ? [
                  {
                    label: "Approve",
                    icon: Check,
                    onClick: () =>
                      showConfirmation(
                        "Approve Campaign",
                        `Are you sure you want to approve the campaign "${row.name}"?`,
                        "Approve",
                        () =>
                          updateItem(row.id, {
                            status: "approved" as CampaignStatus,
                          }),
                        Check
                      ),
                  },
                  {
                    label: "Reject",
                    icon: X,
                    onClick: () =>
                      showConfirmation(
                        "Reject Campaign",
                        `Are you sure you want to reject the campaign "${row.name}"?`,
                        "Reject",
                        () =>
                          updateItem(row.id, {
                            status: "rejected" as CampaignStatus,
                          }),
                        X,
                        "destructive"
                      ),
                  },
                ]
              : []),
            {
              label: "View",
              icon: Eye,
              onClick: () => setSelectedItem(row),
            },
          ]}
        />
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      width: "48px",
    },
  ];

  const detailFields = (campaign: Campaign): DetailField[] =>
    [
      { label: "Advertiser", value: campaign.advertiser },
      {
        label: "Targeting",
        value: (
          <ul className="ml-4 list-disc">
            <li>Geo: {campaign.targeting.geo}</li>
            <li>Language: {campaign.targeting.language}</li>
            <li>Vehicle: {campaign.targeting.vehicleType}</li>
            <li>Time: {campaign.targeting.time}</li>
          </ul>
        ),
      },
      { label: "Budget", value: `$${campaign.budget.toLocaleString()}` },
      { label: "Duration", value: campaign.duration },
      { label: "Created", value: campaign.createdAt, type: "date" as const },
      {
        label: "Status",
        value: <StatusBadge status={campaign.status} colors={statusColors} />,
        type: "badge" as const,
      },
      { label: "Media", value: campaign.mediaUrl, type: "image" as const },
      campaign.rejectReason && campaign.rejectReason.length > 0
        ? { label: "Rejection Reason", value: campaign.rejectReason }
        : undefined,
    ].filter(Boolean) as DetailField[];

  // Filter audit logs for selected campaign
  const campaignAuditLogs = selectedItem
    ? mockCampaignAuditLogs.filter((log) => log.campaignId === selectedItem.id)
    : [];

  return (
    <>
      <BaseAdminPage
        title="Campaign Management"
        description="Review, search, and manage all advertiser campaigns"
        icon={Users}
        data={filteredData}
        columns={columns}
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by name or advertiser..."
        filters={[
          {
            label: "Status",
            value: statusFilterValue,
            options: statusOptions,
            onChange: setStatusFilterValue,
          },
        ]}
        selectedIds={selectedIds}
        onSelectedIdsChange={setSelectedIds}
        selectableRowDisabled={(row) => row.status !== "pending_approval"}
        bulkActions={[
          {
            label: "Approve",
            icon: Check,
            onClick: () =>
              showConfirmation(
                "Approve Campaigns",
                `Are you sure you want to approve ${selectedIds.length} campaign(s)?`,
                "Approve",
                async () => {
                  setLoading(true);
                  setError(null);
                  try {
                    await mockApi(true);
                    selectedIds.forEach((id) =>
                      updateItem(id, { status: "approved" as CampaignStatus })
                    );
                    toast.success(`Approved ${selectedIds.length} campaign(s)`);
                  } catch (e: any) {
                    setError(e.message);
                    toast.error(e.message);
                  } finally {
                    setLoading(false);
                  }
                },
                Check
              ),
            disabled: selectedIds.length === 0,
          },
          {
            label: "Reject",
            icon: X,
            variant: "destructive",
            onClick: () => setShowRejectModal({ ids: selectedIds }),
            disabled: selectedIds.length === 0,
          },
        ]}
        selectedItem={selectedItem}
        onSelectedItemChange={setSelectedItem}
        detailFields={detailFields}
        auditLogs={campaignAuditLogs}
        showAudit={showAudit}
        onShowAuditChange={setShowAudit}
        primaryAction={{
          label: "Create Campaign",
          icon: Plus,
          onClick: () => setShowForm({ mode: "create" }),
        }}
        confirmation={
          confirmation
            ? {
                ...confirmation,
                onClose: closeConfirmation,
              }
            : undefined
        }
        noDataIcon={Users}
        noDataMessage="No campaigns found."
      />

      {/* Campaign Form Modal */}
      {showForm && (
        <CampaignForm
          campaign={showForm.campaign}
          mode={showForm.mode}
          onSubmit={
            showForm.mode === "create"
              ? handleCreateCampaign
              : handleEditCampaign
          }
          onCancel={() => setShowForm(null)}
        />
      )}

      {/* Rejection Reason Modal */}
      <ConfirmationModal
        isOpen={!!showRejectModal}
        onClose={() => {
          setShowRejectModal(null);
          setRejectReason("");
          setRejectError("");
        }}
        title="Reject Campaign"
        message={
          <div>
            <div className="mb-2">Please provide a reason for rejection:</div>
            <textarea
              className="w-full border rounded p-2 text-sm"
              rows={3}
              value={rejectReason}
              onChange={(e) => {
                setRejectReason(e.target.value);
                setRejectError("");
              }}
              placeholder="Enter reason (min 5 characters)"
              disabled={loading}
            />
            {rejectError && (
              <div className="text-red-600 text-xs mt-1">{rejectError}</div>
            )}
          </div>
        }
        confirmLabel="Reject"
        confirmVariant="destructive"
        onConfirm={handleRejectConfirm}
        isLoading={loading}
      />
    </>
  );
};

export default AdminCampaigns;
