import React, { useState, useCallback } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface QRCode {
  id: string;
  name: string;
  shortlink: string;
  destination: string;
  createdAt: string;
  scans: number;
  campaignId?: string;
}

const QRManager: React.FC = () => {
  const [newQRName, setNewQRName] = useState("");
  const [newQRDestination, setNewQRDestination] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const [qrCodes, setQRCodes] = useState<QRCode[]>([
    {
      id: "1",
      name: "Summer Campaign QR",
      shortlink: "https://short.ly/sum24",
      destination: "https://example.com/summer-campaign",
      createdAt: "2024-03-15T10:00:00Z",
      scans: 1234,
      campaignId: "camp_123",
    },
    {
      id: "2",
      name: "Product Launch QR",
      shortlink: "https://short.ly/launch",
      destination: "https://example.com/new-product",
      createdAt: "2024-03-16T14:30:00Z",
      scans: 567,
    },
  ]);

  const handleGenerateQR = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!newQRName || !newQRDestination) return;

      setIsGenerating(true);
      try {
        // TODO: Implement actual QR generation logic
        // 1. Call backend to generate shortlink
        // 2. Generate QR code
        // 3. Save to database

        // Simulated API delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const newQR: QRCode = {
          id: Date.now().toString(),
          name: newQRName,
          shortlink: `https://short.ly/${newQRName
            .toLowerCase()
            .replace(/\s+/g, "-")}`,
          destination: newQRDestination,
          createdAt: new Date().toISOString(),
          scans: 0,
        };

        setQRCodes((prev) => [newQR, ...prev]);
        setNewQRName("");
        setNewQRDestination("");
      } catch (error) {
        console.error("QR generation failed:", error);
        // TODO: Show error notification
      } finally {
        setIsGenerating(false);
      }
    },
    [newQRName, newQRDestination]
  );

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // TODO: Show success notification
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">QR Code Manager</h1>

      <Card className="p-6">
        <form onSubmit={handleGenerateQR} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="qr-name"
                className="block text-sm font-medium mb-1"
              >
                QR Code Name
              </label>
              <Input
                id="qr-name"
                value={newQRName}
                onChange={(e) => setNewQRName(e.target.value)}
                placeholder="e.g., Summer Campaign QR"
                required
              />
            </div>
            <div>
              <label
                htmlFor="qr-destination"
                className="block text-sm font-medium mb-1"
              >
                Destination URL
              </label>
              <Input
                id="qr-destination"
                value={newQRDestination}
                onChange={(e) => setNewQRDestination(e.target.value)}
                placeholder="https://example.com/your-landing-page"
                type="url"
                required
              />
            </div>
          </div>
          <Button
            type="submit"
            disabled={isGenerating || !newQRName || !newQRDestination}
            className="w-full md:w-auto"
          >
            {isGenerating ? "Generating..." : "Generate QR Code"}
          </Button>
        </form>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {qrCodes.map((qr) => (
          <Card key={qr.id} className="p-4">
            <div className="aspect-square bg-gray-100 mb-4 flex items-center justify-center">
              {/* TODO: Replace with actual QR code image */}
              <div className="w-3/4 h-3/4 bg-gray-200 flex items-center justify-center text-gray-400">
                QR Preview
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold truncate" title={qr.name}>
                {qr.name}
              </h3>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Scans:</span>
                <span className="font-medium">{qr.scans.toLocaleString()}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Input value={qr.shortlink} readOnly className="text-sm" />
                <Button
                  onClick={() => copyToClipboard(qr.shortlink)}
                  className="shrink-0"
                  title="Copy shortlink"
                >
                  Copy
                </Button>
              </div>
              <div className="text-xs text-gray-500">
                Created: {new Date(qr.createdAt).toLocaleDateString()}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {qrCodes.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No QR codes generated yet. Create your first one above.
        </div>
      )}
    </div>
  );
};

export default QRManager;
