import React, { useState, useMemo } from "react";
import { TableColumn } from "react-data-table-component";
import { LucideIcon } from "lucide-react";
import PageHeader from "@components/ui/PageHeader";
import SearchAndFilters from "@components/ui/SearchAndFilters";
import BulkActionBar from "@components/ui/BulkActionBar";
import DataTableWrapper from "@components/ui/DataTableWrapper";
import ConfirmationModal from "@components/ui/ConfirmationModal";
import DetailsModal from "@components/ui/DetailsModal";
import AuditLogModal from "@components/ui/AuditLogModal";
import { Button } from "@components/ui/Button";

interface FilterOption {
  label: string;
  value: string;
}

interface BulkAction {
  label: string;
  icon: LucideIcon;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  onClick: () => void;
  disabled?: boolean;
}

export interface DetailField {
  label: string;
  value: React.ReactNode;
  type?: "text" | "badge" | "date" | "image" | "video";
}

interface AuditLogEntry {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
  details?: string;
}

interface BaseAdminPageProps<T> {
  // Page configuration
  title: string;
  description?: string;
  icon: LucideIcon;

  // Data
  data: T[];
  columns: TableColumn<T>[];

  // Search and filters
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  filters?: {
    label: string;
    value: string;
    options: FilterOption[];
    onChange: (value: string) => void;
  }[];

  // Selection
  selectedIds: string[];
  onSelectedIdsChange: (ids: string[]) => void;
  selectableRowDisabled?: (row: T) => boolean;

  // Bulk actions
  bulkActions?: BulkAction[];

  // Details modal
  selectedItem: T | null;
  onSelectedItemChange: (item: T | null) => void;
  detailFields: (item: T) => DetailField[];

  // Audit log
  auditLogs: AuditLogEntry[];
  showAudit: T | null;
  onShowAuditChange: (item: T | null) => void;

  // Actions
  primaryAction?: {
    label: string;
    icon: LucideIcon;
    onClick: () => void;
  };

  // Confirmation
  confirmation?: {
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    confirmIcon?: LucideIcon;
    confirmVariant?: "default" | "destructive";
    onConfirm: () => void;
    onClose: () => void;
  };

  // No data
  noDataIcon?: LucideIcon;
  noDataMessage?: string;
  noDataAction?: React.ReactNode;

  // Additional content
  children?: React.ReactNode;
}

const BaseAdminPage = <T extends Record<string, any>>({
  title,
  description,
  icon: Icon,
  data,
  columns,
  search,
  onSearchChange,
  searchPlaceholder,
  filters = [],
  selectedIds,
  onSelectedIdsChange,
  selectableRowDisabled,
  bulkActions = [],
  selectedItem,
  onSelectedItemChange,
  detailFields,
  auditLogs,
  showAudit,
  onShowAuditChange,
  primaryAction,
  confirmation,
  noDataIcon: NoDataIcon,
  noDataMessage,
  noDataAction,
  children,
}: BaseAdminPageProps<T>) => {
  const filteredData = useMemo(() => {
    let filtered = data;

    // Apply search filter
    if (search.trim()) {
      const s = search.trim().toLowerCase();
      filtered = filtered.filter((item) => {
        // Search in common fields (name, email, etc.)
        const searchableFields = ["name", "email", "advertiser", "uploader"];
        return searchableFields.some((field) =>
          item[field]?.toLowerCase().includes(s)
        );
      });
    }

    return filtered;
  }, [data, search]);

  const handleSelectedRowsChange = (state: { selectedRows: T[] }) => {
    const ids = state.selectedRows.map((item: T) => item.id);
    onSelectedIdsChange(ids);
  };

  const getFilteredAuditLogs = (itemId: string) => {
    return auditLogs.filter((log) => log.id === itemId);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={description}
        icon={Icon}
        actions={
          <div className="flex flex-col md:flex-row gap-2 md:items-center">
            {primaryAction && (
              <Button
                variant="default"
                className="flex items-center"
                onClick={primaryAction.onClick}
              >
                <primaryAction.icon className="w-4 h-4 mr-1" />
                {primaryAction.label}
              </Button>
            )}
            <SearchAndFilters
              search={search}
              onSearchChange={onSearchChange}
              searchPlaceholder={searchPlaceholder}
              filters={filters}
            />
          </div>
        }
      />

      {bulkActions.length > 0 && (
        <BulkActionBar
          selectedCount={selectedIds.length}
          actions={bulkActions}
          onClear={() => onSelectedIdsChange([])}
        />
      )}

      <DataTableWrapper
        columns={columns}
        data={filteredData}
        title={title}
        description={description}
        icon={Icon}
        selectableRows={bulkActions.length > 0}
        selectableRowDisabled={selectableRowDisabled}
        onSelectedRowsChange={handleSelectedRowsChange}
        noDataIcon={NoDataIcon}
        noDataMessage={noDataMessage}
        noDataAction={noDataAction}
      />

      {children}

      {/* Details Modal */}
      <DetailsModal
        isOpen={!!selectedItem}
        onClose={() => onSelectedItemChange(null)}
        title={selectedItem ? (selectedItem as any).name || "Details" : ""}
        icon={Icon}
        fields={selectedItem ? detailFields(selectedItem) : []}
      />

      {/* Audit Log Modal */}
      <AuditLogModal
        isOpen={!!showAudit}
        onClose={() => onShowAuditChange(null)}
        title={`Audit Log for ${showAudit ? (showAudit as any).name : ""}`}
        logs={showAudit ? getFilteredAuditLogs(showAudit.id) : []}
      />

      {/* Confirmation Modal */}
      {confirmation && (
        <ConfirmationModal
          isOpen={confirmation.isOpen}
          onClose={confirmation.onClose}
          title={confirmation.title}
          message={confirmation.message}
          confirmLabel={confirmation.confirmLabel}
          confirmIcon={confirmation.confirmIcon}
          confirmVariant={confirmation.confirmVariant}
          onConfirm={confirmation.onConfirm}
        />
      )}
    </div>
  );
};

export default BaseAdminPage;
