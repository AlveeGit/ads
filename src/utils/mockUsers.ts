export type UserStatus = "active" | "frozen";
export type UserRole = "advertiser" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  lastLogin: string;
}

export const mockUsers: User[] = [
  {
    id: "u1",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "advertiser",
    status: "active",
    createdAt: "2024-01-10T09:00:00Z",
    lastLogin: "2024-06-01T12:30:00Z",
  },
  {
    id: "u2",
    name: "Sara Ali",
    email: "sara.ali@example.com",
    role: "advertiser",
    status: "frozen",
    createdAt: "2024-02-15T11:20:00Z",
    lastLogin: "2024-05-28T08:10:00Z",
  },
  {
    id: "u3",
    name: "Mike Lee",
    email: "mike.lee@example.com",
    role: "advertiser",
    status: "active",
    createdAt: "2024-03-05T14:45:00Z",
    lastLogin: "2024-06-02T09:50:00Z",
  },
  {
    id: "u4",
    name: "Admin User",
    email: "admin@example.com",
    role: "admin",
    status: "active",
    createdAt: "2023-12-01T08:00:00Z",
    lastLogin: "2024-06-03T10:00:00Z",
  },
];

export interface UserAuditLog {
  id: string;
  userId: string;
  action: "created" | "deleted" | "frozen" | "unfrozen" | "updated";
  actor: string;
  timestamp: string;
  details?: string;
}

export const mockUserAuditLogs: UserAuditLog[] = [
  {
    id: "l1",
    userId: "u1",
    action: "created",
    actor: "admin@example.com",
    timestamp: "2024-01-10T09:01:00Z",
    details: "User account created.",
  },
  {
    id: "l2",
    userId: "u2",
    action: "frozen",
    actor: "admin@example.com",
    timestamp: "2024-05-28T09:00:00Z",
    details: "Account frozen due to suspicious activity.",
  },
  {
    id: "l3",
    userId: "u2",
    action: "unfrozen",
    actor: "admin@example.com",
    timestamp: "2024-06-01T10:00:00Z",
    details: "Account reactivated after review.",
  },
  {
    id: "l4",
    userId: "u3",
    action: "updated",
    actor: "admin@example.com",
    timestamp: "2024-06-02T11:00:00Z",
    details: "User email updated.",
  },
];
