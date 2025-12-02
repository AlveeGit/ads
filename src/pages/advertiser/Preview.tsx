import React, { useState, useCallback } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface PreviewSettings {
  time: string;
  location: string;
  language: string;
  vehicleType: "car" | "bike" | "scooter";
}

interface Campaign {
  id: string;
  name: string;
  mediaUrl: string;
  rules: {
    timeRange: string[];
    locations: string[];
    languages: string[];
    vehicleTypes: string[];
  };
}

const Preview: React.FC = () => {
  const [settings, setSettings] = useState<PreviewSettings>({
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
    location: "New York",
    language: "English",
    vehicleType: "car",
  });

  // Sample campaign data - in real app, this would come from your API
  const [selectedCampaign] = useState<Campaign>({
    id: "1",
    name: "Summer Promotion",
    mediaUrl: "https://placeholder.co/600x800",
    rules: {
      timeRange: ["09:00", "18:00"],
      locations: ["New York", "Los Angeles"],
      languages: ["English", "Spanish"],
      vehicleTypes: ["car", "bike"],
    },
  });

  const isRuleMatched = useCallback(() => {
    const currentTime = settings.time;
    const [start, end] = selectedCampaign.rules.timeRange;

    const timeMatch = currentTime >= start && currentTime <= end;
    const locationMatch = selectedCampaign.rules.locations.includes(
      settings.location
    );
    const languageMatch = selectedCampaign.rules.languages.includes(
      settings.language
    );
    const vehicleMatch = selectedCampaign.rules.vehicleTypes.includes(
      settings.vehicleType
    );

    return {
      timeMatch,
      locationMatch,
      languageMatch,
      vehicleMatch,
      allMatch: timeMatch && locationMatch && languageMatch && vehicleMatch,
    };
  }, [settings, selectedCampaign]);

  const matches = isRuleMatched();

  const locations = ["New York", "Los Angeles", "Chicago", "Miami"];
  const languages = ["English", "Spanish", "French", "Arabic"];
  const vehicleTypes = ["car", "bike", "scooter"];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Campaign Preview</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Panel */}
        <Card className="p-6 lg:col-span-1 space-y-6">
          <h2 className="text-xl font-semibold mb-4">Preview Settings</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Time</label>
              <Input
                type="time"
                value={settings.time}
                onChange={(e) =>
                  setSettings((prev) => ({ ...prev, time: e.target.value }))
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Location</label>
              <select
                className="w-full rounded-md border border-gray-300 p-2"
                value={settings.location}
                onChange={(e) =>
                  setSettings((prev) => ({ ...prev, location: e.target.value }))
                }
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Language</label>
              <select
                className="w-full rounded-md border border-gray-300 p-2"
                value={settings.language}
                onChange={(e) =>
                  setSettings((prev) => ({ ...prev, language: e.target.value }))
                }
              >
                {languages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Vehicle Type
              </label>
              <select
                className="w-full rounded-md border border-gray-300 p-2"
                value={settings.vehicleType}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    vehicleType: e.target.value as any,
                  }))
                }
              >
                {vehicleTypes.map((type) => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Rule Match Status */}
          <div className="mt-6 space-y-2">
            <h3 className="text-lg font-medium">Rule Match Status</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Time Range:</span>
                <span
                  className={
                    matches.timeMatch ? "text-green-600" : "text-red-600"
                  }
                >
                  {matches.timeMatch ? "✓" : "✗"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Location:</span>
                <span
                  className={
                    matches.locationMatch ? "text-green-600" : "text-red-600"
                  }
                >
                  {matches.locationMatch ? "✓" : "✗"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Language:</span>
                <span
                  className={
                    matches.languageMatch ? "text-green-600" : "text-red-600"
                  }
                >
                  {matches.languageMatch ? "✓" : "✗"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Vehicle Type:</span>
                <span
                  className={
                    matches.vehicleMatch ? "text-green-600" : "text-red-600"
                  }
                >
                  {matches.vehicleMatch ? "✓" : "✗"}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Tablet Preview */}
        <div className="lg:col-span-2">
          <div className="relative mx-auto" style={{ maxWidth: "768px" }}>
            {/* Tablet Frame */}
            <div className="relative border-[16px] border-gray-800 rounded-[48px] shadow-xl bg-white aspect-[3/4]">
              {/* Screen Content */}
              <div className="absolute inset-0 bg-white overflow-hidden">
                {matches.allMatch ? (
                  <img
                    src={selectedCampaign.mediaUrl}
                    alt="Campaign Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500 text-center p-6">
                    <div>
                      <p className="text-xl font-semibold mb-2">
                        Campaign Not Visible
                      </p>
                      <p className="text-sm">
                        The current settings don't match the campaign rules.
                        Adjust the settings to see the preview.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Tablet Camera */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-black rounded-full" />

              {/* Home Button */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-12 border-2 border-black rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preview;
