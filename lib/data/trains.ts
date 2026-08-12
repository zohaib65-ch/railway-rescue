// ============================================================
// Mock Train Request Data
// ============================================================

import { TrainRequestStatus, TractionType } from "@/lib/constants/status";

export interface TrainRequest {
  id: string;
  trainNumber: string;
  operatingPoint: string;
  stationId: string;
  stationName: string;
  trainLength: number;
  totalWeight: number;
  numberOfWagons: number;
  customerReference: string;
  traction: TractionType;
  destinationStation: string;
  requiredEta: string;
  status: TrainRequestStatus;
  publishedAt: string;
  publishedBy: string;
  publisherCompany: string;
  locomotiveClass: string;
  parkingDuration: string;
  bidsCount: number;
}

export const MOCK_TRAIN_REQUESTS: TrainRequest[] = [
  {
    id: "TR-001",
    trainNumber: "ICE 1523",
    operatingPoint: "AH",
    stationId: "hh",
    stationName: "Hamburg Hbf",
    trainLength: 200,
    totalWeight: 420,
    numberOfWagons: 8,
    customerReference: "REF-DB-2024-HH-4821",
    traction: TractionType.AC_15KV,
    destinationStation: "München Hbf",
    requiredEta: "2024-12-15T14:30:00",
    status: TrainRequestStatus.AVAILABLE,
    publishedAt: "2024-12-15T08:15:00",
    publishedBy: "usr-001",
    publisherCompany: "Deutsche Bahn AG",
    locomotiveClass: "BR 101",
    parkingDuration: "3h 45min",
    bidsCount: 2,
  },
  {
    id: "TR-002",
    trainNumber: "RE 4412",
    operatingPoint: "KK",
    stationId: "k",
    stationName: "Köln Hbf",
    trainLength: 150,
    totalWeight: 310,
    numberOfWagons: 6,
    customerReference: "REF-DB-2024-K-1102",
    traction: TractionType.AC_15KV,
    destinationStation: "Frankfurt (Main) Hbf",
    requiredEta: "2024-12-15T16:00:00",
    status: TrainRequestStatus.IN_RESERVATION,
    publishedAt: "2024-12-15T09:30:00",
    publishedBy: "usr-001",
    publisherCompany: "Deutsche Bahn AG",
    locomotiveClass: "BR 146",
    parkingDuration: "2h 10min",
    bidsCount: 3,
  },
  {
    id: "TR-003",
    trainNumber: "FLX 3290",
    operatingPoint: "BLS",
    stationId: "b",
    stationName: "Berlin Hbf",
    trainLength: 180,
    totalWeight: 380,
    numberOfWagons: 7,
    customerReference: "REF-FLX-2024-B-0091",
    traction: TractionType.AC_15KV,
    destinationStation: "Hamburg Hbf",
    requiredEta: "2024-12-15T18:45:00",
    status: TrainRequestStatus.ASSIGNED,
    publishedAt: "2024-12-15T06:00:00",
    publishedBy: "usr-002",
    publisherCompany: "FlixTrain GmbH",
    locomotiveClass: "BR 182",
    parkingDuration: "5h 20min",
    bidsCount: 4,
  },
  {
    id: "TR-004",
    trainNumber: "GZ 8841",
    operatingPoint: "FF",
    stationId: "f",
    stationName: "Frankfurt (Main) Hbf",
    trainLength: 450,
    totalWeight: 1200,
    numberOfWagons: 28,
    customerReference: "REF-CARGO-2024-F-5523",
    traction: TractionType.DIESEL,
    destinationStation: "Stuttgart Hbf",
    requiredEta: "2024-12-16T06:00:00",
    status: TrainRequestStatus.AVAILABLE,
    publishedAt: "2024-12-15T10:45:00",
    publishedBy: "usr-001",
    publisherCompany: "Deutsche Bahn AG",
    locomotiveClass: "BR 218",
    parkingDuration: "1h 30min",
    bidsCount: 0,
  },
  {
    id: "TR-005",
    trainNumber: "IC 2091",
    operatingPoint: "MH",
    stationId: "m",
    stationName: "München Hbf",
    trainLength: 220,
    totalWeight: 460,
    numberOfWagons: 10,
    customerReference: "REF-DB-2024-M-7744",
    traction: TractionType.AC_15KV,
    destinationStation: "Nürnberg Hbf",
    requiredEta: "2024-12-15T20:00:00",
    status: TrainRequestStatus.AVAILABLE,
    publishedAt: "2024-12-15T11:00:00",
    publishedBy: "usr-001",
    publisherCompany: "Deutsche Bahn AG",
    locomotiveClass: "BR 120",
    parkingDuration: "45min",
    bidsCount: 1,
  },
  {
    id: "TR-006",
    trainNumber: "RE 7702",
    operatingPoint: "HH",
    stationId: "h",
    stationName: "Hannover Hbf",
    trainLength: 140,
    totalWeight: 280,
    numberOfWagons: 5,
    customerReference: "REF-WFB-2024-H-3301",
    traction: TractionType.DIESEL,
    destinationStation: "Bremen Hbf",
    requiredEta: "2024-12-15T15:30:00",
    status: TrainRequestStatus.AVAILABLE,
    publishedAt: "2024-12-15T12:00:00",
    publishedBy: "usr-001",
    publisherCompany: "Deutsche Bahn AG",
    locomotiveClass: "BR 612",
    parkingDuration: "2h 05min",
    bidsCount: 0,
  },
];
