import React, { useState } from "react";
import { TableColumn } from "react-data-table-component";
import {
  Flag,
  Check,
  X,
  Pencil,
  FileText,
  AlertTriangle,
  Shield,
  Plus,
  Eye,
} from "lucide-react";
import {
  mockMedia,
  MediaItem,
  MediaStatus,
  mockMediaAuditLogs,
  MediaAuditLog,
} from "@utils/mockMedia";
import BaseAdminPage from "@components/admin/BaseAdminPage";
import { useAdminPage } from "@hooks/useAdminPage";
import StatusBadge from "@components/ui/StatusBadge";
import ActionDropdown from "@components/ui/ActionDropdown";
import MediaForm from "@components/MediaForm";
import toast from "react-hot-toast";

const statusColors: Record<MediaStatus, string> = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
  approved: "bg-green-100 text-green-800 border-green-300",
  rejected: "bg-red-100 text-red-800 border-red-300",
  flagged: "bg-orange-100 text-orange-800 border-orange-300",
};

const statusOptions = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Flagged", value: "flagged" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
];

const mediaTypeOptions = [
  { value: "image/jpeg", label: "Image (JPEG)" },
  { value: "image/png", label: "Image (PNG)" },
  { value: "image/gif", label: "Image (GIF)" },
  { value: "video/mp4", label: "Video (MP4)" },
  { value: "video/mov", label: "Video (MOV)" },
  { value: "video/avi", label: "Video (AVI)" },
];

const AdminMedia: React.FC = () => {
  const [showForm, setShowForm] = useState<{
    mode: "create" | "edit";
    media?: MediaItem;
  } | null>(null);
  const [auditLogs, setAuditLogs] =
    useState<MediaAuditLog[]>(mockMediaAuditLogs);

  const {
    data: media,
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
  } = useAdminPage<MediaItem>({
    initialData: mockMedia,
    searchFields: ["name", "uploader"],
    statusFilter: {
      field: "status",
      options: statusOptions,
    },
    onBulkAction: (action, ids) => {
      if (action === "approve") {
        ids.forEach((id) =>
          updateItem(id, { status: "approved" as MediaStatus })
        );
        toast.success(`Approved ${ids.length} media item(s)`);
      } else if (action === "reject") {
        ids.forEach((id) =>
          updateItem(id, { status: "rejected" as MediaStatus })
        );
        toast.success(`Rejected ${ids.length} media item(s)`);
      }
    },
    onItemAction: (action, item) => {
      if (action === "approve") {
        updateItem(item.id, { status: "approved" as MediaStatus });
        toast.success("Media approved");
      } else if (action === "reject") {
        updateItem(item.id, { status: "rejected" as MediaStatus });
        toast.success("Media rejected");
      } else if (action === "edit") {
        setShowForm({ mode: "edit", media: item });
      } else if (action === "view") {
        setSelectedItem(item);
      } else if (action === "toggleReported") {
        updateItem(item.id, { reported: !item.reported });
        setAuditLogs((prev) => [
          {
            id: Math.random().toString(36).slice(2, 10),
            mediaId: item.id,
            action: item.reported ? "unreported" : "reported",
            actor: "admin@example.com",
            timestamp: new Date().toISOString(),
            details: item.reported
              ? "Report flag removed by admin."
              : "Marked as reported by admin.",
          },
          ...prev,
        ]);
        toast.success(
          item.reported
            ? `Removed report flag from "${item.name}"`
            : `Marked "${item.name}" as reported`
        );
      } else if (action === "audit") {
        setShowAudit(item);
      }
    },
  });

  const columns: TableColumn<MediaItem>[] = [
    {
      name: "Preview",
      cell: (row) => (
        <div className="w-24 h-14 rounded overflow-hidden border bg-muted flex items-center justify-center my-2">
          {row.type.startsWith("image/") ? (
            <img
              src={row.url}
              alt={row.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = "/src/assets/images/test.jpg";
              }}
            />
          ) : (
            <video
              src={row.url}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = "/src/assets/videos/about.mp4";
              }}
            />
          )}
        </div>
      ),
      sortable: false,
    },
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
    },
    {
      name: "Type",
      selector: (row) => row.type,
      sortable: true,
      cell: (row) => (
        <span className="text-sm text-muted-foreground">
          {mediaTypeOptions.find((opt) => opt.value === row.type)?.label ||
            row.type}
        </span>
      ),
    },
    {
      name: "Uploader",
      selector: (row) => row.uploader,
      sortable: true,
    },
    {
      name: "Uploaded",
      selector: (row) => row.uploadedAt,
      sortable: true,
      cell: (row) => new Date(row.uploadedAt).toLocaleDateString(),
    },
    {
      name: "Status",
      selector: (row) => row.status,
      sortable: true,
      cell: (row) => <StatusBadge status={row.status} colors={statusColors} />,
    },
    {
      name: "Reported",
      cell: (row) => (
        <span>
          {row.reported ? (
            <StatusBadge
              status="Reported"
              colors={{ Reported: "bg-red-100 text-red-800 border-red-300" }}
              icon={AlertTriangle}
            />
          ) : (
            <StatusBadge
              status="Clean"
              colors={{ Clean: "bg-gray-100 text-gray-800 border-gray-300" }}
              icon={Shield}
            />
          )}
        </span>
      ),
      sortable: false,
    },
    {
      name: "",
      cell: (row) => (
        <ActionDropdown
          actions={[
            ...(row.status === "pending" || row.status === "flagged"
              ? [
                  {
                    label: "Approve",
                    icon: Check,
                    onClick: () =>
                      showConfirmation(
                        "Approve Media",
                        `Are you sure you want to approve \"${row.name}\"?`,
                        "Approve",
                        () =>
                          updateItem(row.id, {
                            status: "approved" as MediaStatus,
                          }),
                        Check
                      ),
                  },
                  {
                    label: "Reject",
                    icon: X,
                    onClick: () =>
                      showConfirmation(
                        "Reject Media",
                        `Are you sure you want to reject \"${row.name}\"?`,
                        "Reject",
                        () =>
                          updateItem(row.id, {
                            status: "rejected" as MediaStatus,
                          }),
                        X,
                        "destructive"
                      ),
                  },
                ]
              : []),
            {
              label: "Edit",
              icon: Pencil,
              onClick: () => setShowForm({ mode: "edit", media: row }),
            },
            {
              label: row.reported ? "Remove Report Flag" : "Mark as Reported",
              icon: row.reported ? Shield : AlertTriangle,
              onClick: () => updateItem(row.id, { reported: !row.reported }),
            },
            {
              label: "Audit",
              icon: FileText,
              onClick: () => setShowAudit(row),
            },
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

  const detailFields = (media: MediaItem) => [
    { label: "Uploader", value: media.uploader },
    {
      label: "Type",
      value:
        mediaTypeOptions.find((opt) => opt.value === media.type)?.label ||
        media.type,
    },
    { label: "Uploaded", value: media.uploadedAt, type: "date" as const },
    {
      label: "Status",
      value: <StatusBadge status={media.status} colors={statusColors} />,
      type: "badge" as const,
    },
    {
      label: "Reported",
      value: media.reported ? (
        <StatusBadge
          status="Reported"
          colors={{ Reported: "bg-red-100 text-red-800 border-red-300" }}
          icon={AlertTriangle}
        />
      ) : (
        <StatusBadge
          status="Clean"
          colors={{ Clean: "bg-gray-100 text-gray-800 border-gray-300" }}
          icon={Shield}
        />
      ),
      type: "badge" as const,
    },
    {
      label: "Media",
      value: media.url,
      type: media.type.startsWith("image/")
        ? ("image" as const)
        : ("video" as const),
    },
  ];

  const handleCreateMedia = (
    values: Omit<MediaItem, "id" | "createdAt" | "uploadedAt">
  ) => {
    const newMedia: MediaItem = {
      ...values,
      id: Math.random().toString(36).slice(2, 10),
      createdAt: new Date().toISOString(),
      uploadedAt: new Date().toISOString(),
    };
    addItem(newMedia);
    setShowForm(null);
    toast.success("Media created");
  };

  const handleEditMedia = (
    values: Omit<MediaItem, "id" | "createdAt" | "uploadedAt">
  ) => {
    if (showForm?.media) {
      updateItem(showForm.media.id, values);
      setShowForm(null);
      toast.success("Media updated");
    }
  };

  return (
    <>
      <BaseAdminPage
        title="Media Moderation"
        description="Approve or reject uploaded and flagged media"
        icon={Flag}
        data={filteredData}
        columns={columns}
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by name or uploader..."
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
        selectableRowDisabled={(row) =>
          !(row.status === "pending" || row.status === "flagged")
        }
        bulkActions={[
          {
            label: "Approve",
            icon: Check,
            onClick: () =>
              showConfirmation(
                "Approve Media",
                `Are you sure you want to approve ${selectedIds.length} media item(s)?`,
                "Approve",
                () =>
                  selectedIds.forEach((id) =>
                    updateItem(id, { status: "approved" as MediaStatus })
                  ),
                Check
              ),
            disabled: selectedIds.length === 0,
          },
          {
            label: "Reject",
            icon: X,
            variant: "destructive",
            onClick: () =>
              showConfirmation(
                "Reject Media",
                `Are you sure you want to reject ${selectedIds.length} media item(s)?`,
                "Reject",
                () =>
                  selectedIds.forEach((id) =>
                    updateItem(id, { status: "rejected" as MediaStatus })
                  ),
                X,
                "destructive"
              ),
            disabled: selectedIds.length === 0,
          },
        ]}
        selectedItem={selectedItem}
        onSelectedItemChange={setSelectedItem}
        detailFields={detailFields}
        auditLogs={auditLogs.map((log) => ({
          id: log.id,
          action: log.action,
          actor: log.actor,
          timestamp: log.timestamp,
          details: log.details,
        }))}
        showAudit={showAudit}
        onShowAuditChange={setShowAudit}
        primaryAction={{
          label: "Create Media",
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
        noDataIcon={Flag}
        noDataMessage="No media found."
      />
      {showForm && (
        <MediaForm
          media={showForm.media}
          mode={showForm.mode}
          onSubmit={
            showForm.mode === "create" ? handleCreateMedia : handleEditMedia
          }
          onCancel={() => setShowForm(null)}
        />
      )}
    </>
  );
};

export default AdminMedia;
