export type CampaignStatus =
  | "draft"
  | "pending_approval"
  | "approved"
  | "live"
  | "expired"
  | "rejected";

export interface Campaign {
  id: string;
  name: string;
  advertiser: string;
  targeting: {
    geo: string;
    language: string;
    vehicleType: string;
    time: string;
  };
  budget: number;
  duration: string;
  mediaUrl: string;
  status: CampaignStatus;
  createdAt: string;
  rejectReason?: string;
}

export const mockCampaigns: Campaign[] = [
  {
    id: "1",
    name: "Spring Promo",
    advertiser: "Acme Corp",
    targeting: {
      geo: "UAE",
      language: "English",
      vehicleType: "Sedan",
      time: "08:00-20:00",
    },
    budget: 10000,
    duration: "2024-03-25 to 2024-04-25",
    status: "approved",
    mediaUrl: "/assets/images/test1.jpg",
    createdAt: "2024-03-25T10:00:00Z",
  },
  {
    id: "2",
    name: "Ramadan Special",
    advertiser: "Sara Ali",
    targeting: {
      geo: "KSA",
      language: "Arabic",
      vehicleType: "SUV",
      time: "18:00-23:00",
    },
    budget: 15000,
    duration: "2024-03-10 to 2024-04-10",
    status: "rejected",
    mediaUrl: "/assets/images/test2.jpg",
    createdAt: "2024-03-05T14:30:00Z",
    rejectReason: "Budget allocation did not meet minimum requirements.",
  },
  {
    id: "3",
    name: "Summer Bonanza",
    advertiser: "mike.lee@example.com",
    targeting: {
      geo: "Qatar",
      language: "English",
      vehicleType: "Hatchback",
      time: "10:00-22:00",
    },
    budget: 3000,
    duration: "2024-06-01 to 2024-06-30",
    mediaUrl: "/src/assets/images/ui3.png",
    status: "approved",
    createdAt: "2024-05-20T09:00:00Z",
  },
];

export interface CampaignAuditLog {
  id: string;
  campaignId: string;
  action: string;
  actor: string;
  timestamp: string;
  details?: string;
}

export const mockCampaignAuditLogs: CampaignAuditLog[] = [
  {
    id: "a1",
    campaignId: "1",
    action: "created",
    actor: "admin@example.com",
    timestamp: "2024-03-25T10:01:00Z",
    details: "Campaign created by admin.",
  },
  {
    id: "a2",
    campaignId: "1",
    action: "approved",
    actor: "admin@example.com",
    timestamp: "2024-03-26T09:00:00Z",
    details: "Campaign approved after review.",
  },
  {
    id: "a3",
    campaignId: "2",
    action: "created",
    actor: "sara.ali@example.com",
    timestamp: "2024-03-05T14:31:00Z",
    details: "Campaign created by advertiser.",
  },
  {
    id: "a4",
    campaignId: "2",
    action: "rejected",
    actor: "admin@example.com",
    timestamp: "2024-03-06T10:00:00Z",
    details: "Campaign rejected due to policy violation.",
  },
];
