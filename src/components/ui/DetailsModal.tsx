import React from "react";
import { Button } from "@components/ui/Button";
import { X, LucideIcon } from "lucide-react";

interface DetailField {
  label: string;
  value: React.ReactNode;
  type?: "text" | "badge" | "date" | "image" | "video";
}

interface DetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  icon?: LucideIcon;
  fields: DetailField[];
  actions?: React.ReactNode;
  className?: string;
}

const DetailsModal: React.FC<DetailsModalProps> = ({
  isOpen,
  onClose,
  title,
  icon: Icon,
  fields,
  actions,
  className = "",
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div
        className={`bg-background rounded-lg shadow-lg max-w-lg w-full p-6 relative ${className}`}
      >
        <button
          className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
          onClick={onClose}
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-xl font-bold mb-2 flex items-center">
          {Icon && <Icon className="mr-2 h-5 w-5" />}
          {title}
        </h2>
        <div className="space-y-2 mb-4">
          {fields.map((field, index) => (
            <div key={index} className="text-sm">
              <span className="font-semibold">{field.label}:</span>{" "}
              {field.type === "date" ? (
                <span>{new Date(field.value as string).toLocaleString()}</span>
              ) : field.type === "badge" ? (
                <span className="inline-block">{field.value}</span>
              ) : field.type === "image" ? (
                <img
                  src={field.value as string}
                  alt={field.label}
                  className="w-40 h-20 object-cover rounded shadow border mx-auto mt-2"
                />
              ) : field.type === "video" ? (
                <video
                  src={field.value as string}
                  className="w-40 h-20 object-cover rounded shadow border mx-auto mt-2"
                  controls
                />
              ) : (
                <span className="font-medium text-foreground">
                  {field.value}
                </span>
              )}
            </div>
          ))}
        </div>
        {actions && (
          <div className="flex justify-end space-x-2 mt-4">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailsModal;
