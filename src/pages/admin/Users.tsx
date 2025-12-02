import React, { useState } from "react";
import { TableColumn } from "react-data-table-component";
import {
  Users as UsersIcon,
  Snowflake,
  Unlock,
  Eye,
  Plus,
  Trash2,
  FileText,
  X,
  Pencil,
  MoreVertical,
  Copy,
} from "lucide-react";
import {
  mockUsers,
  User,
  UserStatus,
  UserRole,
  mockUserAuditLogs,
  UserAuditLog,
} from "@utils/mockUsers";
import BaseAdminPage from "@components/admin/BaseAdminPage";
import { useAdminPage } from "@hooks/useAdminPage";
import StatusBadge from "@components/ui/StatusBadge";
import ActionDropdown from "@components/ui/ActionDropdown";
import UserForm from "@components/UserForm";
import toast from "react-hot-toast";

const statusColors: Record<UserStatus, string> = {
  active: "bg-green-100 text-green-800 border-green-300",
  frozen: "bg-red-100 text-red-800 border-red-300",
};
const roleColors: Record<UserRole, string> = {
  admin: "bg-blue-100 text-blue-800 border-blue-300",
  advertiser: "bg-yellow-100 text-yellow-800 border-yellow-300",
};

const statusOptions = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Frozen", value: "frozen" },
];
const roleOptions = [
  { label: "All", value: "all" },
  { label: "Advertiser", value: "advertiser" },
  { label: "Admin", value: "admin" },
];

const AdminUsers: React.FC = () => {
  const [showForm, setShowForm] = useState<{
    mode: "create" | "edit";
    user?: User;
  } | null>(null);
  const [auditLogs, setAuditLogs] = useState<UserAuditLog[]>(mockUserAuditLogs);
  const [roleFilter, setRoleFilter] = useState<UserRole | "all">("all");

  const {
    data: users,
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
  } = useAdminPage<User>({
    initialData: mockUsers,
    searchFields: ["name", "email"],
    statusFilter: {
      field: "status",
      options: statusOptions,
    },
    onBulkAction: (action, ids) => {
      if (action === "freeze") {
        ids.forEach((id) => updateItem(id, { status: "frozen" as UserStatus }));
        toast.success(`Frozen ${ids.length} user(s)`);
      } else if (action === "unfreeze") {
        ids.forEach((id) => updateItem(id, { status: "active" as UserStatus }));
        toast.success(`Unfroze ${ids.length} user(s)`);
      } else if (action === "delete") {
        ids.forEach((id) =>
          updateItem(id, { status: "deleted" as UserStatus })
        );
        toast.success(`Deleted ${ids.length} user(s)`);
      }
    },
    onItemAction: (action, user) => {
      if (action === "freeze") {
        updateItem(user.id, {
          status: user.status === "active" ? "frozen" : "active",
        });
        toast.success(
          user.status === "active" ? "User frozen" : "User unfrozen"
        );
      } else if (action === "edit") {
        setShowForm({ mode: "edit", user });
      } else if (action === "delete") {
        // Remove user from list
        updateItem(user.id, { status: "deleted" as UserStatus });
        toast.success("User deleted");
      } else if (action === "view") {
        setSelectedItem(user);
      } else if (action === "audit") {
        setShowAudit(user);
      }
    },
  });

  const columns: TableColumn<User>[] = [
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
      name: "Email",
      selector: (row) => row.email,
      sortable: true,
      cell: (row) => (
        <span className="flex items-center gap-1" title={row.email}>
          {row.email}
          <button
            type="button"
            className="ml-1 p-1 rounded hover:bg-accent focus:outline-none"
            onClick={() => navigator.clipboard.writeText(row.email)}
            aria-label="Copy email"
          >
            <Copy className="w-4 h-4" />
          </button>
        </span>
      ),
      grow: 2,
      width: "270px",
    },
    {
      name: "Role",
      selector: (row) => row.role,
      sortable: true,
      cell: (row) => <StatusBadge status={row.role} colors={roleColors} />,
      width: "120px",
    },
    {
      name: "Created",
      selector: (row) => row.createdAt,
      sortable: true,
      cell: (row) => new Date(row.createdAt).toLocaleDateString(),
    },
    {
      name: "Last Login",
      selector: (row) => row.lastLogin,
      sortable: true,
      cell: (row) => new Date(row.lastLogin).toLocaleDateString(),
    },
    {
      name: "Status",
      selector: (row) => row.status,
      sortable: true,
      cell: (row) => <StatusBadge status={row.status} colors={statusColors} />,
    },
    {
      name: "",
      cell: (row) => (
        <ActionDropdown
          actions={
            [
              row.role === "advertiser"
                ? {
                    label: row.status === "active" ? "Freeze" : "Unfreeze",
                    icon: row.status === "active" ? Snowflake : Unlock,
                    onClick: () =>
                      updateItem(row.id, {
                        status: row.status === "active" ? "frozen" : "active",
                      }),
                  }
                : null,
              row.role === "advertiser"
                ? {
                    label: "Delete",
                    icon: Trash2,
                    onClick: () =>
                      updateItem(row.id, { status: "deleted" as UserStatus }),
                    variant: "destructive",
                  }
                : null,
              {
                label: "Edit",
                icon: Pencil,
                onClick: () => setShowForm({ mode: "edit", user: row }),
              },
              {
                label: "View",
                icon: Eye,
                onClick: () => setSelectedItem(row),
              },
              {
                label: "Audit",
                icon: FileText,
                onClick: () => setShowAudit(row),
              },
            ].filter(Boolean) as any
          }
        />
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      width: "48px",
    },
  ];

  const detailFields = (user: User) => [
    { label: "Email", value: user.email },
    {
      label: "Role",
      value: <StatusBadge status={user.role} colors={roleColors} />,
      type: "badge" as const,
    },
    {
      label: "Status",
      value: <StatusBadge status={user.status} colors={statusColors} />,
      type: "badge" as const,
    },
    { label: "Created", value: user.createdAt, type: "date" as const },
    { label: "Last Login", value: user.lastLogin, type: "date" as const },
  ];

  const handleCreateUser = (
    values: Omit<User, "id" | "createdAt" | "lastLogin" | "status">
  ) => {
    const newUser: User = {
      ...values,
      id: Math.random().toString(36).slice(2, 10),
      status: "active",
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    };
    addItem(newUser);
    setShowForm(null);
    toast.success("User created");
  };

  const handleEditUser = (
    values: Omit<User, "id" | "createdAt" | "lastLogin" | "status">
  ) => {
    if (showForm?.user) {
      updateItem(showForm.user.id, values);
      setShowForm(null);
      toast.success("User updated");
    }
  };

  return (
    <>
      <BaseAdminPage
        title="User Management"
        description="Manage advertiser accounts and permissions"
        icon={UsersIcon}
        data={filteredData}
        columns={columns}
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by name or email..."
        filters={[
          {
            label: "Role",
            value: roleFilter,
            options: roleOptions,
            onChange: setRoleFilter,
          },
          {
            label: "Status",
            value: statusFilterValue,
            options: statusOptions,
            onChange: setStatusFilterValue,
          },
        ]}
        selectedIds={selectedIds}
        onSelectedIdsChange={setSelectedIds}
        selectableRowDisabled={(row) => row.role !== "advertiser"}
        bulkActions={[
          {
            label: "Freeze",
            icon: Snowflake,
            onClick: () =>
              selectedIds.forEach((id) =>
                updateItem(id, { status: "frozen" as UserStatus })
              ),
            disabled: selectedIds.length === 0,
          },
          {
            label: "Unfreeze",
            icon: Unlock,
            onClick: () =>
              selectedIds.forEach((id) =>
                updateItem(id, { status: "active" as UserStatus })
              ),
            disabled: selectedIds.length === 0,
          },
          {
            label: "Delete",
            icon: Trash2,
            variant: "destructive",
            onClick: () =>
              selectedIds.forEach((id) =>
                updateItem(id, { status: "deleted" as UserStatus })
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
          label: "Create User",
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
        noDataIcon={UsersIcon}
        noDataMessage="No users found."
      />
      {showForm && (
        <UserForm
          user={showForm.user}
          mode={showForm.mode}
          onSubmit={
            showForm.mode === "create" ? handleCreateUser : handleEditUser
          }
          onCancel={() => setShowForm(null)}
        />
      )}
    </>
  );
};

export default AdminUsers;
