import React from "react";
import { Button } from "@components/ui/Button";
import { X, FileText } from "lucide-react";

interface AuditLogEntry {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
  details?: string;
}

interface AuditLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  logs: AuditLogEntry[];
  className?: string;
}

const AuditLogModal: React.FC<AuditLogModalProps> = ({
  isOpen,
  onClose,
  title,
  logs,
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
          <FileText className="mr-2 h-5 w-5" />
          {title}
        </h2>
        <div className="space-y-2 max-h-80 overflow-y-auto">
          {logs.length === 0 ? (
            <div className="text-muted-foreground text-sm">
              No audit log entries found.
            </div>
          ) : (
            logs
              .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
              .map((log) => (
                <div key={log.id} className="border rounded p-2 text-sm">
                  <div className="font-semibold capitalize">{log.action}</div>
                  <div className="text-muted-foreground">
                    {new Date(log.timestamp).toLocaleString()}
                  </div>
                  <div className="text-muted-foreground">By: {log.actor}</div>
                  {log.details && <div className="mt-1">{log.details}</div>}
                </div>
              ))
          )}
        </div>
        <div className="flex justify-end space-x-2 mt-4">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AuditLogModal;
