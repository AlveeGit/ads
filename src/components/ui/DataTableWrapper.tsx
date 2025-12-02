import React from "react";
import DataTable, { TableColumn } from "react-data-table-component";
import { LucideIcon } from "lucide-react";

interface DataTableWrapperProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  title: string;
  description?: string;
  icon?: LucideIcon;
  selectableRows?: boolean;
  selectableRowDisabled?: (row: T) => boolean;
  onSelectedRowsChange?: (state: { selectedRows: T[] }) => void;
  noDataIcon?: LucideIcon;
  noDataMessage?: string;
  noDataAction?: React.ReactNode;
  pagination?: boolean;
  highlightOnHover?: boolean;
  pointerOnHover?: boolean;
  responsive?: boolean;
  className?: string;
}

const DataTableWrapper = <T extends Record<string, any>>({
  columns,
  data,
  title,
  description,
  icon: Icon,
  selectableRows = false,
  selectableRowDisabled,
  onSelectedRowsChange,
  noDataIcon: NoDataIcon,
  noDataMessage = "No data found.",
  noDataAction,
  pagination = true,
  highlightOnHover = true,
  pointerOnHover = true,
  responsive = true,
  className = "",
}: DataTableWrapperProps<T>) => {
  const customStyles = {
    rows: {
      style: {
        minHeight: "48px",
      },
    },
    headRow: {
      style: {
        borderTop: "1px solid rgba(0, 0, 0, 0.1)",
        borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
        backgroundColor: "rgba(0, 0, 0, 0.05)",
      },
    },
  };

  const noDataComponent = (
    <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
      <div className="text-center">
        {NoDataIcon && (
          <NoDataIcon className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
        )}
        <p className="text-muted-foreground">{noDataMessage}</p>
        {noDataAction && <div className="mt-2">{noDataAction}</div>}
      </div>
    </div>
  );

  return (
    <div className={`bg-card rounded-lg border ${className}`}>
      <div className="p-6 border-b">
        <div className="flex items-center gap-2 mb-1">
          {Icon && <Icon className="h-5 w-5" />}
          <h3 className="text-lg font-semibold">{title}</h3>
        </div>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="p-6">
        <DataTable
          customStyles={customStyles}
          columns={columns}
          data={data}
          pagination={pagination}
          highlightOnHover={highlightOnHover}
          pointerOnHover={pointerOnHover}
          responsive={responsive}
          selectableRows={selectableRows}
          selectableRowsHighlight={selectableRows}
          onSelectedRowsChange={onSelectedRowsChange}
          selectableRowDisabled={selectableRowDisabled}
          noDataComponent={noDataComponent}
        />
      </div>
    </div>
  );
};

export default DataTableWrapper;
