import React, { useState } from "react";
import { Settings as SettingsIcon } from "lucide-react";
import PageHeader from "@components/ui/PageHeader";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@components/ui/Card";
import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input";

const mockTenants = [
  { id: "t1", name: "Default Tenant" },
  { id: "t2", name: "Acme Corp" },
  { id: "t3", name: "Beta Group" },
];
const mockZones = [
  { id: "z1", name: "UAE" },
  { id: "z2", name: "KSA" },
  { id: "z3", name: "Qatar" },
];
const mockFeatureToggles = [
  { key: "mediaModeration", label: "Media Moderation", enabled: true },
  { key: "bonusIncentives", label: "Bonus Incentives", enabled: false },
  { key: "qrManager", label: "QR Code Manager", enabled: true },
  { key: "tabletPreview", label: "Tablet Preview", enabled: true },
  { key: "fraudDetection", label: "Fraud Detection", enabled: false },
];

const AdminSettings: React.FC = () => {
  // Tenant state
  const [selectedTenant, setSelectedTenant] = useState(mockTenants[0].id);
  const [tenantName, setTenantName] = useState(mockTenants[0].name);
  // Zone state
  const [selectedZone, setSelectedZone] = useState(mockZones[0].id);
  const [zoneName, setZoneName] = useState(mockZones[0].name);
  // Feature toggles state
  const [featureToggles, setFeatureToggles] = useState(
    mockFeatureToggles.map((f) => ({ ...f }))
  );
  // Save feedback
  const [tenantSaved, setTenantSaved] = useState(false);
  const [zoneSaved, setZoneSaved] = useState(false);
  const [featuresSaved, setFeaturesSaved] = useState(false);

  // Handlers
  const handleTenantChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value;
    setSelectedTenant(id);
    const t = mockTenants.find((t) => t.id === id);
    setTenantName(t ? t.name : "");
    setTenantSaved(false);
  };
  const handleZoneChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value;
    setSelectedZone(id);
    const z = mockZones.find((z) => z.id === id);
    setZoneName(z ? z.name : "");
    setZoneSaved(false);
  };
  const handleFeatureToggle = (key: string) => {
    setFeatureToggles((prev) =>
      prev.map((f) => (f.key === key ? { ...f, enabled: !f.enabled } : f))
    );
    setFeaturesSaved(false);
  };
  const handleTenantSave = () => {
    setTenantSaved(true);
  };
  const handleZoneSave = () => {
    setZoneSaved(true);
  };
  const handleFeaturesSave = () => {
    setFeaturesSaved(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="System Settings"
        description="Manage tenant, zone, and feature toggles."
        icon={SettingsIcon}
      />

      {/* Tenant Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Tenant Settings</CardTitle>
          <CardDescription>Select and edit tenant name.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <select
              className="px-3 py-2 rounded-md border border-input bg-background text-sm"
              value={selectedTenant}
              onChange={handleTenantChange}
            >
              {mockTenants.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            <Input
              value={tenantName}
              onChange={(e) => {
                setTenantName(e.target.value);
                setTenantSaved(false);
              }}
              className="w-64"
            />
            <Button onClick={handleTenantSave} variant="default">
              Save
            </Button>
            {tenantSaved && (
              <span className="text-green-600 text-sm ml-2">Saved!</span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Zone Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Zone Settings</CardTitle>
          <CardDescription>Select and edit zone name.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <select
              className="px-3 py-2 rounded-md border border-input bg-background text-sm"
              value={selectedZone}
              onChange={handleZoneChange}
            >
              {mockZones.map((z) => (
                <option key={z.id} value={z.id}>
                  {z.name}
                </option>
              ))}
            </select>
            <Input
              value={zoneName}
              onChange={(e) => {
                setZoneName(e.target.value);
                setZoneSaved(false);
              }}
              className="w-64"
            />
            <Button onClick={handleZoneSave} variant="default">
              Save
            </Button>
            {zoneSaved && (
              <span className="text-green-600 text-sm ml-2">Saved!</span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Feature Toggles */}
      <Card>
        <CardHeader>
          <CardTitle>Feature Toggles</CardTitle>
          <CardDescription>
            Enable or disable system features for all tenants/zones.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            {featureToggles.map((f) => (
              <div key={f.key} className="flex items-center gap-4">
                <span className="w-48">{f.label}</span>
                <label className="inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={f.enabled}
                    onChange={() => handleFeatureToggle(f.key)}
                    className="form-checkbox h-5 w-5 text-primary rounded"
                  />
                  <span className="ml-2 text-sm">
                    {f.enabled ? "Enabled" : "Disabled"}
                  </span>
                </label>
              </div>
            ))}
            <div className="mt-4 flex items-center gap-2">
              <Button onClick={handleFeaturesSave} variant="default">
                Save
              </Button>
              {featuresSaved && (
                <span className="text-green-600 text-sm ml-2">Saved!</span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminSettings;
