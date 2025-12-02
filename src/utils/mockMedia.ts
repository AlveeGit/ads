export type MediaStatus = "pending" | "approved" | "rejected" | "flagged";

export interface MediaItem {
  id: string;
  name: string;
  type: string;
  url: string;
  status: MediaStatus;
  uploadedAt: string;
  createdAt: string;
  reported: boolean;
  uploader: string;
}

export interface MediaAuditLog {
  id: string;
  mediaId: string;
  action: string;
  actor: string;
  timestamp: string;
  details?: string;
}

export const mockMedia: MediaItem[] = [
  {
    id: "m1",
    name: "Spring Sale Banner",
    type: "image/jpeg",
    url: "/src/assets/images/ui1.png",
    status: "pending",
    uploadedAt: "2024-06-01T10:00:00Z",
    createdAt: "2024-06-01T09:00:00Z",
    reported: false,
    uploader: "john.doe@example.com",
  },
  {
    id: "m2",
    name: "Ramadan Promo Video",
    type: "video/mp4",
    url: "/src/assets/videos/about.mp4",
    status: "flagged",
    uploadedAt: "2024-06-02T12:30:00Z",
    createdAt: "2024-06-02T11:00:00Z",
    reported: true,
    uploader: "sara.ali@example.com",
  },
  {
    id: "m3",
    name: "Summer Bonanza Image",
    type: "image/png",
    url: "/src/assets/images/ui3.png",
    status: "approved",
    uploadedAt: "2024-05-28T09:15:00Z",
    createdAt: "2024-05-28T08:00:00Z",
    reported: false,
    uploader: "mike.lee@example.com",
  },
  {
    id: "m4",
    name: "AI Flagged Ad",
    type: "image/jpeg",
    url: "/src/assets/images/ui2.png",
    status: "flagged",
    uploadedAt: "2024-06-03T08:00:00Z",
    createdAt: "2024-06-03T07:00:00Z",
    reported: true,
    uploader: "john.doe@example.com",
  },
];

export const mockMediaAuditLogs: MediaAuditLog[] = [
  {
    id: "a1",
    mediaId: "m1",
    action: "created",
    actor: "john.doe@example.com",
    timestamp: "2024-06-01T09:00:00Z",
    details: "Media uploaded.",
  },
  {
    id: "a2",
    mediaId: "m2",
    action: "created",
    actor: "sara.ali@example.com",
    timestamp: "2024-06-02T11:00:00Z",
    details: "Media uploaded.",
  },
  {
    id: "a3",
    mediaId: "m3",
    action: "created",
    actor: "mike.lee@example.com",
    timestamp: "2024-05-28T08:00:00Z",
    details: "Media uploaded.",
  },
  {
    id: "a4",
    mediaId: "m4",
    action: "created",
    actor: "john.doe@example.com",
    timestamp: "2024-06-03T07:00:00Z",
    details: "Media uploaded.",
  },
];
