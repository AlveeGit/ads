export interface ConsentLog {
  id: string;
  userId: string;
  userEmail: string;
  consentType: string;
  status: "granted" | "revoked";
  timestamp: string;
  details?: string;
}

export interface OverrideRequest {
  id: string;
  userId: string;
  userEmail: string;
  requestType: string;
  status: "pending" | "approved" | "rejected";
  requestedAt: string;
  reviewedAt?: string;
  reviewer?: string;
  reason?: string;
}

export const mockConsentLogs: ConsentLog[] = [
  {
    id: "c1",
    userId: "u1",
    userEmail: "john.doe@example.com",
    consentType: "GDPR Marketing",
    status: "granted",
    timestamp: "2024-06-01T10:00:00Z",
    details: "User accepted marketing consent.",
  },
  {
    id: "c2",
    userId: "u2",
    userEmail: "sara.ali@example.com",
    consentType: "GDPR Analytics",
    status: "revoked",
    timestamp: "2024-06-02T12:30:00Z",
    details: "User revoked analytics consent.",
  },
  {
    id: "c3",
    userId: "u3",
    userEmail: "mike.lee@example.com",
    consentType: "GDPR Marketing",
    status: "granted",
    timestamp: "2024-06-03T09:15:00Z",
  },
];

export const mockOverrideRequests: OverrideRequest[] = [
  {
    id: "o1",
    userId: "u2",
    userEmail: "sara.ali@example.com",
    requestType: "Data Deletion",
    status: "pending",
    requestedAt: "2024-06-04T14:00:00Z",
    reason: "User requested full data deletion under GDPR.",
  },
  {
    id: "o2",
    userId: "u1",
    userEmail: "john.doe@example.com",
    requestType: "Consent Override",
    status: "approved",
    requestedAt: "2024-06-02T11:00:00Z",
    reviewedAt: "2024-06-03T10:00:00Z",
    reviewer: "admin@example.com",
    reason: "User provided written consent for override.",
  },
  {
    id: "o3",
    userId: "u3",
    userEmail: "mike.lee@example.com",
    requestType: "Data Access",
    status: "rejected",
    requestedAt: "2024-06-01T09:30:00Z",
    reviewedAt: "2024-06-01T15:00:00Z",
    reviewer: "admin@example.com",
    reason: "Request did not meet criteria.",
  },
];
