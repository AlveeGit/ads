import { useState, useMemo } from "react";
import toast from "react-hot-toast";

interface UseAdminPageOptions<T> {
  initialData: T[];
  searchFields?: (keyof T)[];
  statusFilter?: {
    field: keyof T;
    options: { label: string; value: string }[];
  };
  onBulkAction?: (action: string, ids: string[]) => void;
  onItemAction?: (action: string, item: T) => void;
}

export function useAdminPage<T extends Record<string, any>>({
  initialData,
  searchFields = ["name", "email", "advertiser", "uploader"],
  statusFilter,
  onBulkAction,
  onItemAction,
}: UseAdminPageOptions<T>) {
  const [data, setData] = useState<T[]>(initialData);
  const [search, setSearch] = useState("");
  const [statusFilterValue, setStatusFilterValue] = useState<string>("all");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedItem, setSelectedItem] = useState<T | null>(null);
  const [showAudit, setShowAudit] = useState<T | null>(null);
  const [confirmation, setConfirmation] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    confirmIcon?: any;
    confirmVariant?: "default" | "destructive";
    onConfirm: () => void;
  } | null>(null);

  const filteredData = useMemo(() => {
    let filtered = data;

    // Apply status filter
    if (statusFilter && statusFilterValue !== "all") {
      filtered = filtered.filter(
        (item) => item[statusFilter.field] === statusFilterValue
      );
    }

    // Apply search filter
    if (search.trim()) {
      const s = search.trim().toLowerCase();
      filtered = filtered.filter((item) => {
        return searchFields.some((field) =>
          String(item[field]).toLowerCase().includes(s)
        );
      });
    }

    return filtered;
  }, [data, search, statusFilterValue, statusFilter, searchFields]);

  const handleBulkAction = (action: string) => {
    if (selectedIds.length === 0) {
      toast.error("No items selected");
      return;
    }

    if (onBulkAction) {
      onBulkAction(action, selectedIds);
    }

    setSelectedIds([]);
  };

  const handleItemAction = (action: string, item: T) => {
    if (onItemAction) {
      onItemAction(action, item);
    }
  };

  const showConfirmation = (
    title: string,
    message: string,
    confirmLabel: string,
    onConfirm: () => void,
    confirmIcon?: any,
    confirmVariant?: "default" | "destructive"
  ) => {
    setConfirmation({
      isOpen: true,
      title,
      message,
      confirmLabel,
      confirmIcon,
      confirmVariant,
      onConfirm: () => {
        onConfirm();
        setConfirmation(null);
      },
    });
  };

  const closeConfirmation = () => {
    setConfirmation(null);
  };

  const updateData = (newData: T[]) => {
    setData(newData);
  };

  const addItem = (item: T) => {
    setData((prev) => [item, ...prev]);
  };

  const updateItem = (id: string, updates: Partial<T>) => {
    setData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const removeItem = (id: string) => {
    setData((prev) => prev.filter((item) => item.id !== id));
  };

  return {
    // Data
    data,
    filteredData,
    updateData,
    addItem,
    updateItem,
    removeItem,

    // Search and filters
    search,
    setSearch,
    statusFilterValue,
    setStatusFilterValue,

    // Selection
    selectedIds,
    setSelectedIds,
    selectedItem,
    setSelectedItem,

    // Audit
    showAudit,
    setShowAudit,

    // Confirmation
    confirmation,
    showConfirmation,
    closeConfirmation,

    // Actions
    handleBulkAction,
    handleItemAction,
  };
}
