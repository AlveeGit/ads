import React, { useState, useMemo } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@components/ui/Card";
import { Button } from "@components/ui/Button";
import {
  Users,
  Eye,
  Search,
  Plus,
  Edit,
  Trash2,
  BarChart3,
  X,
} from "lucide-react";
import { mockCampaigns, Campaign, CampaignStatus } from "@utils/mockCampaigns";
import DataTable, { TableColumn } from "react-data-table-component";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";
import toast from "react-hot-toast";
import CampaignForm from "@components/CampaignForm";

const statusColors: Record<string, string> = {
  pending_approval: "bg-yellow-100 text-yellow-800 border-yellow-300",
  approved: "bg-green-100 text-green-800 border-green-300",
  rejected: "bg-red-100 text-red-800 border-red-300",
  draft: "bg-gray-100 text-gray-800 border-gray-300",
  live: "bg-blue-100 text-blue-800 border-blue-300",
  expired: "bg-gray-200 text-gray-500 border-gray-300",
};

const statusOptions: { label: string; value: CampaignStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Draft", value: "draft" },
  { label: "Pending", value: "pending_approval" },
  { label: "Approved", value: "approved" },
  { label: "Live", value: "live" },
  { label: "Rejected", value: "rejected" },
  { label: "Expired", value: "expired" },
];

const AdvertiserCampaigns: React.FC = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>(mockCampaigns);
  const [selected, setSelected] = useState<Campaign | null>(null);
  const [statusFilter, setStatusFilter] = useState<CampaignStatus | "all">(
    "all"
  );
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState<{
    mode: "create" | "edit";
    campaign?: Campaign;
  } | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Campaign | null>(null);

  // Mock current user email - in real app this would come from auth context
  const currentUserEmail = "john.doe@example.com";

  const handleCreateCampaign = (
    values: Omit<Campaign, "id" | "createdAt" | "status">
  ) => {
    const newCampaign: Campaign = {
      ...values,
      id: Date.now().toString(),
      status: "draft",
      createdAt: new Date().toISOString(),
    };
    setCampaigns((prev) => [newCampaign, ...prev]);
    setShowForm(null);
  };

  const handleEditCampaign = (
    values: Omit<Campaign, "id" | "createdAt" | "status">
  ) => {
    if (showForm?.campaign) {
      setCampaigns((prev) =>
        prev.map((c) =>
          c.id === showForm.campaign!.id ? { ...c, ...values } : c
        )
      );
      setShowForm(null);
    }
  };

  const handleDeleteCampaign = (campaign: Campaign) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== campaign.id));
    setDeleteConfirm(null);
    toast.success("Campaign deleted successfully");
  };

  const filteredCampaigns = useMemo(() => {
    let filtered = campaigns.filter((c) => c.advertiser === currentUserEmail);
    if (statusFilter !== "all") {
      filtered = filtered.filter((c) => c.status === statusFilter);
    }
    if (search.trim()) {
      const s = search.trim().toLowerCase();
      filtered = filtered.filter((c) => c.name.toLowerCase().includes(s));
    }
    return filtered;
  }, [campaigns, statusFilter, search, currentUserEmail]);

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

  const columns: TableColumn<Campaign>[] = [
    {
      name: "Name",
      selector: (row) => row.name,
      sortable: true,
      cell: (row) => (
        <span
          className="font-medium underline cursor-pointer"
          onClick={() => setSelected(row)}
        >
          {row.name}
        </span>
      ),
      grow: 2,
      width: "150px",
    },
    {
      name: "Targeting",
      cell: (row) => (
        <div className="flex flex-wrap gap-1">
          <span
            className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-0.5 rounded-full"
            title={`Geo: ${row.targeting.geo}`}
          >
            {row.targeting.geo}
          </span>
          <span
            className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded-full"
            title={`Lang: ${row.targeting.language}`}
          >
            {row.targeting.language}
          </span>
          <span
            className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-0.5 rounded-full"
            title={`Vehicle: ${row.targeting.vehicleType}`}
          >
            {row.targeting.vehicleType}
          </span>
        </div>
      ),
      sortable: false,
      grow: 2,
      width: "250px",
    },
    {
      name: "Budget",
      selector: (row) => row.budget,
      sortable: true,
      cell: (row) => `$${row.budget.toLocaleString()}`,
    },
    {
      name: "Duration",
      selector: (row) => row.duration,
      sortable: true,
      cell: (row) => <span title={row.duration}>{row.duration}</span>,
      grow: 2,
      width: "220px",
    },
    {
      name: "Media",
      cell: (row) => (
        <img
          src={row.mediaUrl}
          alt={row.name}
          className="w-20 h-10 object-cover rounded shadow border"
        />
      ),
      sortable: false,
    },
    {
      name: "Created",
      selector: (row) => row.createdAt,
      sortable: true,
      cell: (row) => new Date(row.createdAt).toLocaleDateString(),
    },
    {
      name: "Status",
      selector: (row) => row.status,
      sortable: true,
      cell: (row) => (
        <span
          className={`inline-block px-2 py-1 rounded border text-xs font-semibold w-full text-center ${
            statusColors[row.status] ||
            "bg-gray-100 text-gray-800 border-gray-300"
          }`}
        >
          {row.status.replace("_", " ")}
        </span>
      ),
      width: "140px",
    },
    {
      name: "",
      cell: (row) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="icon" variant="ghost" className="h-8 w-8 p-0">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() => setShowForm({ mode: "edit", campaign: row })}
              disabled={row.status === "live" || row.status === "expired"}
            >
              <Edit className="w-4 h-4 mr-2" /> Edit
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSelected(row)}>
              <Eye className="w-4 h-4 mr-2" /> View Details
            </DropdownMenuItem>
            <DropdownMenuItem>
              <BarChart3 className="w-4 h-4 mr-2" /> Analytics
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => setDeleteConfirm(row)}
              disabled={row.status === "live" || row.status === "approved"}
              className="text-red-600"
            >
              <Trash2 className="w-4 h-4 mr-2" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      width: "48px",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Campaigns</h1>
          <p className="text-muted-foreground">
            Create, manage, and track your advertising campaigns
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-2 md:items-center">
          <Button
            onClick={() => setShowForm({ mode: "create" })}
            className="w-full md:w-auto"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Campaign
          </Button>
          <div className="relative">
            <input
              type="text"
              className="pl-9 pr-3 py-2 rounded-md border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              placeholder="Search campaigns..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ minWidth: 200 }}
            />
            <Search className="absolute left-2 top-2.5 w-4 h-4 text-muted-foreground" />
          </div>
          <select
            className="ml-0 md:ml-2 px-3 py-2 rounded-md border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as CampaignStatus | "all")
            }
          >
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="mr-2 h-5 w-5" />
            {statusFilter === "all"
              ? "All My Campaigns"
              : `${
                  statusOptions.find((o) => o.value === statusFilter)?.label
                } Campaigns`}
          </CardTitle>
          <CardDescription>
            {filteredCampaigns.length} campaign(s) found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            customStyles={customStyles}
            columns={columns}
            data={filteredCampaigns}
            pagination
            highlightOnHover
            pointerOnHover
            responsive
            noDataComponent={
              <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
                <div className="text-center">
                  <Users className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">No campaigns found.</p>
                  <Button
                    onClick={() => setShowForm({ mode: "create" })}
                    className="mt-2"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Your First Campaign
                  </Button>
                </div>
              </div>
            }
          />
        </CardContent>
      </Card>

      {/* Campaign Details Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-background rounded-lg shadow-lg max-w-lg w-full p-6 relative">
            <button
              className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold mb-2 flex items-center">
              <Users className="mr-2 h-5 w-5" /> {selected.name}
            </h2>
            <div className="mb-2 text-sm">
              <span className="font-semibold">Targeting:</span>
              <ul className="ml-4 list-disc">
                <li>Geo: {selected.targeting.geo}</li>
                <li>Language: {selected.targeting.language}</li>
                <li>Vehicle: {selected.targeting.vehicleType}</li>
                <li>Time: {selected.targeting.time}</li>
              </ul>
            </div>
            <div className="mb-2 text-sm">
              <span className="font-semibold">Budget:</span> $
              {selected.budget.toLocaleString()}
            </div>
            <div className="mb-2 text-sm">
              <span className="font-semibold">Duration:</span>{" "}
              {selected.duration}
            </div>
            <div className="mb-2 text-sm">
              <span className="font-semibold">Created:</span>{" "}
              {new Date(selected.createdAt).toLocaleString()}
            </div>
            <div className="mb-4">
              <img
                src={selected.mediaUrl}
                alt={selected.name}
                className="w-40 h-20 object-cover rounded shadow border mx-auto"
              />
            </div>
            <div className="mb-2">
              <span
                className={`inline-block px-2 py-1 rounded border text-xs font-semibold ${
                  statusColors[selected.status] ||
                  "bg-gray-100 text-gray-800 border-gray-300"
                }`}
              >
                {selected.status.replace("_", " ")}
              </span>
            </div>
            <div className="flex justify-end space-x-2 mt-4">
              <Button variant="outline" onClick={() => setSelected(null)}>
                Close
              </Button>
              <Button
                onClick={() => {
                  setSelected(null);
                  setShowForm({ mode: "edit", campaign: selected });
                }}
                disabled={
                  selected.status === "live" || selected.status === "expired"
                }
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-background rounded-lg shadow-lg max-w-sm w-full p-6 relative">
            <button
              className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
              onClick={() => setDeleteConfirm(null)}
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-2">Delete Campaign</h3>
            <p className="mb-4 text-sm">
              Are you sure you want to delete the campaign{" "}
              <span className="font-semibold">{deleteConfirm.name}</span>? This
              action cannot be undone.
            </p>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setDeleteConfirm(null)}>
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={() => handleDeleteCampaign(deleteConfirm)}
              >
                <Trash2 className="w-4 h-4 mr-1" /> Delete
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Campaign Form Modal */}
      {showForm && (
        <CampaignForm
          campaign={showForm.campaign}
          mode={showForm.mode}
          onSubmit={
            showForm.mode === "create"
              ? handleCreateCampaign
              : handleEditCampaign
          }
          onCancel={() => setShowForm(null)}
        />
      )}
    </div>
  );
};

export default AdvertiserCampaigns;
