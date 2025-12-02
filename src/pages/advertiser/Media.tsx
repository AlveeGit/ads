import React, { useState, useCallback } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

interface MediaItem {
  id: string;
  name: string;
  type: string;
  url: string;
  status: "pending" | "approved" | "rejected";
  uploadedAt: string;
}

const Media: React.FC = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([
    {
      id: "1",
      name: "Campaign Banner 1",
      type: "image/jpeg",
      url: "https://placeholder.co/600x400",
      status: "approved",
      uploadedAt: "2024-03-15T10:00:00Z",
    },
    {
      id: "2",
      name: "Promotional Video",
      type: "video/mp4",
      url: "https://placeholder.co/600x400",
      status: "pending",
      uploadedAt: "2024-03-16T14:30:00Z",
    },
  ]);

  const handleFileUpload = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = event.target.files;
      if (!files?.length) return;

      setIsUploading(true);
      try {
        // TODO: Implement actual upload logic using pre-signed S3 URLs
        // 1. Request pre-signed URL from backend
        // 2. Upload file to S3
        // 3. Send metadata to backend

        // Simulated upload delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        const newMedia: MediaItem = {
          id: Date.now().toString(),
          name: files[0].name,
          type: files[0].type,
          url: URL.createObjectURL(files[0]),
          status: "pending",
          uploadedAt: new Date().toISOString(),
        };

        setMediaItems((prev) => [newMedia, ...prev]);
      } catch (error) {
        console.error("Upload failed:", error);
        // TODO: Show error notification
      } finally {
        setIsUploading(false);
      }
    },
    []
  );

  const getStatusColor = (status: MediaItem["status"]) => {
    switch (status) {
      case "approved":
        return "text-green-600";
      case "rejected":
        return "text-red-600";
      default:
        return "text-yellow-600";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Media Library</h1>
        <div className="relative">
          <input
            type="file"
            id="file-upload"
            className="hidden"
            accept="image/*,video/*"
            onChange={handleFileUpload}
            disabled={isUploading}
          />
          <label
            htmlFor="file-upload"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer disabled:opacity-50"
          >
            {isUploading ? (
              <>
                <LoadingSpinner className="w-4 h-4 mr-2" />
                Uploading...
              </>
            ) : (
              "Upload Media"
            )}
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mediaItems.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <div className="aspect-video bg-gray-100">
              {item.type.startsWith("image/") ? (
                <img
                  src={item.url}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <video
                  src={item.url}
                  className="w-full h-full object-cover"
                  controls
                />
              )}
            </div>
            <div className="p-4">
              <h3 className="font-semibold truncate" title={item.name}>
                {item.name}
              </h3>
              <div className="flex justify-between items-center mt-2">
                <span
                  className={`text-sm ${getStatusColor(
                    item.status
                  )} capitalize`}
                >
                  {item.status}
                </span>
                <span className="text-sm text-gray-500">
                  {new Date(item.uploadedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {mediaItems.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No media files uploaded yet. Click "Upload Media" to add your first
          file.
        </div>
      )}
    </div>
  );
};

export default Media;
