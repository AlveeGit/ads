import React from "react";
import { Button } from "@components/ui/Button";
import { LucideIcon } from "lucide-react";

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

interface BulkActionBarProps {
  selectedCount: number;
  actions: BulkAction[];
  onClear?: () => void;
  className?: string;
}

const BulkActionBar: React.FC<BulkActionBarProps> = ({
  selectedCount,
  actions,
  onClear,
  className = "",
}) => {
  if (selectedCount === 0) return null;

  return (
    <div
      className={`flex items-center gap-2 bg-muted p-2 rounded border mb-2 sticky top-0 z-20 ${className}`}
    >
      <span className="font-medium">
        Bulk actions for {selectedCount} item(s):
      </span>
      {actions.map((action, index) => (
        <Button
          key={index}
          size="sm"
          variant={action.variant || "default"}
          onClick={action.onClick}
          disabled={action.disabled}
        >
          <action.icon className="w-4 h-4 mr-1" />
          {action.label}
        </Button>
      ))}
      {onClear && (
        <Button size="sm" variant="outline" onClick={onClear}>
          Clear
        </Button>
      )}
    </div>
  );
};

export default BulkActionBar;
