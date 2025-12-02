import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@components/ui/Button";
import { Upload, X, Image, File, Check } from "lucide-react";
import toast from "react-hot-toast";

interface MediaUploadProps {
  onUpload: (url: string) => void;
  currentUrl?: string;
  accept?: string[];
  maxSize?: number;
}

const MediaUpload: React.FC<MediaUploadProps> = ({
  onUpload,
  currentUrl,
  accept = ["image/*", "video/*"],
  maxSize = 10 * 1024 * 1024, // 10MB
}) => {
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(
    currentUrl || null
  );

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (acceptedFiles.length === 0) return;

      const file = acceptedFiles[0];
      setUploading(true);

      try {
        // Simulate file upload to get pre-signed URL
        // In real implementation, this would call your API
        await new Promise((resolve) => setTimeout(resolve, 2000));

        // Mock pre-signed URL generation
        const mockUrl = URL.createObjectURL(file);

        // In real app, you would get the actual S3 pre-signed URL from your API
        // const response = await api.post('/media/upload', { fileName: file.name, fileType: file.type });
        // const { uploadUrl, fileUrl } = response.data;

        setUploadedUrl(mockUrl);
        onUpload(mockUrl);
        toast.success("Media uploaded successfully!");
      } catch (error) {
        console.error("Upload failed:", error);
        toast.error("Upload failed. Please try again.");
      } finally {
        setUploading(false);
      }
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive, fileRejections } =
    useDropzone({
      onDrop,
      accept: accept.reduce((acc, type) => ({ ...acc, [type]: [] }), {}),
      maxSize,
      multiple: false,
    });

  const removeFile = () => {
    setUploadedUrl(null);
    onUpload("");
    toast.success("Media removed");
  };

  const getFileIcon = (url: string) => {
    if (url.includes("video") || url.includes(".mp4") || url.includes(".mov")) {
      return <File className="w-8 h-8" />;
    }
    return <Image className="w-8 h-8" />;
  };

  if (fileRejections.length > 0) {
    const error = fileRejections[0].errors[0];
    if (error.code === "file-too-large") {
      toast.error(
        `File is too large. Maximum size is ${maxSize / 1024 / 1024}MB`
      );
    } else if (error.code === "file-invalid-type") {
      toast.error("Invalid file type. Please upload an image or video.");
    }
  }

  return (
    <div className="space-y-4">
      {uploadedUrl ? (
        <div className="border rounded-lg p-4 bg-muted/50">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium">Uploaded Media</h4>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={removeFile}
              className="h-6 w-6"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex items-center space-x-3">
            {getFileIcon(uploadedUrl)}
            <div className="flex-1">
              <p className="text-sm font-medium">Media File</p>
              <p className="text-xs text-muted-foreground">Click to preview</p>
            </div>
            <Check className="w-5 h-5 text-green-600" />
          </div>
          <div className="mt-3">
            <img
              src={uploadedUrl}
              alt="Uploaded media"
              className="w-full h-32 object-cover rounded border"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        </div>
      ) : (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
            isDragActive
              ? "border-primary bg-primary/5"
              : "border-muted-foreground/25 hover:border-primary/50"
          }`}
        >
          <input {...getInputProps()} />
          <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
          {uploading ? (
            <div className="space-y-2">
              <p className="text-sm font-medium">Uploading...</p>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full animate-pulse"></div>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-sm font-medium">
                {isDragActive ? "Drop the file here" : "Drag & drop media here"}
              </p>
              <p className="text-xs text-muted-foreground">
                or click to select file
              </p>
              <p className="text-xs text-muted-foreground">
                Supports: JPG, PNG, GIF, MP4, MOV (max {maxSize / 1024 / 1024}
                MB)
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MediaUpload;
