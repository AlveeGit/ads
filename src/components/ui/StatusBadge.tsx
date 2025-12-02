import React from "react";
import { LucideIcon } from "lucide-react";

interface StatusBadgeProps {
  status: string;
  colors: Record<string, string>;
  icon?: LucideIcon;
  className?: string;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  colors,
  icon: Icon,
  className = "",
}) => {
  const colorClass =
    colors[status] || "bg-gray-100 text-gray-800 border-gray-300";

  return (
    <span
      className={`inline-block px-2 py-1 rounded border text-xs font-semibold ${colorClass} ${className}`}
    >
      {Icon && <Icon className="w-3 h-3 inline mr-1" />}
      {status.replace("_", " ")}
    </span>
  );
};

export default StatusBadge;
