export interface TestSimulation {
  id: string;
  type: "ride" | "impression" | "bonus";
  description: string;
  lastRun?: string;
  lastResult?: string;
}

export interface TestEventLog {
  id: string;
  simulationType: "ride" | "impression" | "bonus";
  timestamp: string;
  status: "success" | "error";
  message: string;
}

export const mockTestSimulations: TestSimulation[] = [
  {
    id: "sim1",
    type: "ride",
    description: "Simulate a test ride event (for device/campaign logic)",
  },
  {
    id: "sim2",
    type: "impression",
    description: "Simulate an ad impression event (for analytics pipeline)",
  },
  {
    id: "sim3",
    type: "bonus",
    description: "Simulate a bonus payout (for incentive logic)",
  },
];

export const mockTestEventLogs: TestEventLog[] = [
  {
    id: "log1",
    simulationType: "ride",
    timestamp: "2024-06-01T10:00:00Z",
    status: "success",
    message: "Test ride event processed successfully.",
  },
  {
    id: "log2",
    simulationType: "impression",
    timestamp: "2024-06-01T10:05:00Z",
    status: "success",
    message: "Test impression event sent to analytics.",
  },
  {
    id: "log3",
    simulationType: "bonus",
    timestamp: "2024-06-01T10:10:00Z",
    status: "error",
    message: "Bonus payout simulation failed: insufficient test data.",
  },
];
