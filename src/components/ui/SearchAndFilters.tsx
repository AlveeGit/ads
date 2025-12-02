import React from "react";
import { Search } from "lucide-react";

interface FilterOption {
  label: string;
  value: string;
}

interface SearchAndFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  filters?: {
    label: string;
    value: string;
    options: FilterOption[];
    onChange: (value: string) => void;
  }[];
  className?: string;
}

const SearchAndFilters: React.FC<SearchAndFiltersProps> = ({
  search,
  onSearchChange,
  searchPlaceholder = "Search...",
  filters = [],
  className = "",
}) => {
  return (
    <div
      className={`flex flex-col md:flex-row gap-2 md:items-center ${className}`}
    >
      <div className="relative">
        <input
          type="text"
          className="pl-9 pr-3 py-2 rounded-md border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          placeholder={searchPlaceholder}
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{ minWidth: 200 }}
        />
        <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
      </div>
      {filters.map((filter, index) => (
        <select
          key={filter.label}
          className="ml-0 md:ml-2 px-3 py-2 rounded-md border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          value={filter.value}
          onChange={(e) => filter.onChange(e.target.value)}
        >
          {filter.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ))}
    </div>
  );
};

export default SearchAndFilters;
