// ============================================================
// Realistic Freight Train Request Mock Data (DB InfraGO Aligned)
// ============================================================

import {
  TrainRequestStatus,
  RequestType,
  LocomotiveRequirement,
  TractionType,
} from "@/lib/constants/status";

export interface TrainRequest {
  id: string;
  trainNumber: string;
  operatingPoint: string; // DS100 Code
  stationId: string;
  stationName: string;
  region: "Nord" | "Süd" | "West" | "Ost";
  coordinates: [number, number]; // [lat, lng]
  trainLength: number; // meters
  totalWeight: number; // metric tonnes
  numberOfWagons: number;
  customerReference: string;
  
  // Core Request Classification
  requestType: RequestType;
  locomotiveRequirement?: LocomotiveRequirement;
  existingLocomotive?: string; // Shown when Personnel Only, e.g. "BR 193"
  traction: TractionType;
  
  destinationStation: string;
  destinationOperatingPoint: string;
  destinationCoordinates?: [number, number];
  
  // Required Departure (ETD) & Arrival (ETA)
  requiredDeparture: string;
  requiredArrival: string;
  
  // Available/Parked From & Expected Parked Until
  parkedFrom: string;
  expectedParkedUntil: string;
  
  status: TrainRequestStatus;
  publishedAt: string;
  publishedBy: string;
  publisherCompany: string;
  bidsCount: number;
}

export const MOCK_TRAIN_REQUESTS: TrainRequest[] = [
  {
    id: "TR-001",
    trainNumber: "DGS 49345",
    operatingPoint: "AM",
    stationId: "am",
    stationName: "Maschen Rbf",
    region: "Nord",
    coordinates: [53.42066, 10.0354],
    trainLength: 640,
    totalWeight: 1850,
    numberOfWagons: 32,
    customerReference: "REF-DBC-2024-AM-8411",
    requestType: RequestType.LOCOMOTIVE_AND_PERSONNEL,
    locomotiveRequirement: LocomotiveRequirement.ELECTRIC,
    traction: TractionType.AC_15KV,
    destinationStation: "München-Laim Rbf",
    destinationOperatingPoint: "MLR",
    destinationCoordinates: [48.1461, 11.49381],
    requiredDeparture: "2024-12-15T10:00:00",
    requiredArrival: "2024-12-15T22:30:00",
    parkedFrom: "2024-12-15T06:15:00",
    expectedParkedUntil: "2024-12-16T04:00:00",
    status: TrainRequestStatus.AVAILABLE,
    publishedAt: "2024-12-15T07:30:00",
    publishedBy: "usr-001",
    publisherCompany: "DB Cargo AG",
    bidsCount: 2,
  },
  {
    id: "TR-002",
    trainNumber: "KT 42175",
    operatingPoint: "KKAN",
    stationId: "kkan",
    stationName: "Köln-Kalk Nord",
    region: "West",
    coordinates: [50.94125, 7.01433],
    trainLength: 580,
    totalWeight: 1420,
    numberOfWagons: 26,
    customerReference: "REF-TXL-2024-K-3302",
    requestType: RequestType.PERSONNEL_ONLY,
    existingLocomotive: "BR 193 Vectron",
    traction: TractionType.AC_15KV,
    destinationStation: "Kornwestheim Rbf",
    destinationOperatingPoint: "TK",
    destinationCoordinates: [48.8582, 9.17341],
    requiredDeparture: "2024-12-15T12:30:00",
    requiredArrival: "2024-12-15T18:00:00",
    parkedFrom: "2024-12-15T08:00:00",
    expectedParkedUntil: "2024-12-15T23:59:00",
    status: TrainRequestStatus.IN_RESERVATION,
    publishedAt: "2024-12-15T08:45:00",
    publishedBy: "usr-002",
    publisherCompany: "TX Logistik AG",
    bidsCount: 3,
  },
  {
    id: "TR-003",
    trainNumber: "GA 62849",
    operatingPoint: "EDRH",
    stationId: "edrh",
    stationName: "Duisburg-Ruhrort Hafen",
    region: "West",
    coordinates: [51.46161, 6.79974],
    trainLength: 690,
    totalWeight: 2100,
    numberOfWagons: 34,
    customerReference: "REF-CAP-2024-DU-9104",
    requestType: RequestType.LOCOMOTIVE_ONLY,
    locomotiveRequirement: LocomotiveRequirement.DIESEL_VLOK,
    traction: TractionType.DIESEL,
    destinationStation: "Mannheim Rbf",
    destinationOperatingPoint: "RMR",
    destinationCoordinates: [49.45094, 8.53725],
    requiredDeparture: "2024-12-15T15:00:00",
    requiredArrival: "2024-12-16T02:30:00",
    parkedFrom: "2024-12-15T09:30:00",
    expectedParkedUntil: "2024-12-16T08:00:00",
    status: TrainRequestStatus.ASSIGNED,
    publishedAt: "2024-12-15T06:00:00",
    publishedBy: "usr-003",
    publisherCompany: "Captrain Deutschland GmbH",
    bidsCount: 4,
  },
  {
    id: "TR-004",
    trainNumber: "EZ 51843",
    operatingPoint: "NNR",
    stationId: "nnr",
    stationName: "Nürnberg Rbf",
    region: "Süd",
    coordinates: [49.41548, 11.0816],
    trainLength: 520,
    totalWeight: 1180,
    numberOfWagons: 22,
    customerReference: "REF-HRG-2024-N-4421",
    requestType: RequestType.LOCOMOTIVE_AND_PERSONNEL,
    locomotiveRequirement: LocomotiveRequirement.DUAL_MODE,
    traction: TractionType.AC_15KV,
    destinationStation: "Halle (Saale) Gbf",
    destinationOperatingPoint: "LHG",
    destinationCoordinates: [51.48072, 11.98647],
    requiredDeparture: "2024-12-15T14:15:00",
    requiredArrival: "2024-12-15T21:45:00",
    parkedFrom: "2024-12-15T10:00:00",
    expectedParkedUntil: "2024-12-16T06:00:00",
    status: TrainRequestStatus.AVAILABLE,
    publishedAt: "2024-12-15T10:30:00",
    publishedBy: "usr-004",
    publisherCompany: "Hector Rail Germany",
    bidsCount: 1,
  },
  {
    id: "TR-005",
    trainNumber: "DGS 95432",
    operatingPoint: "BSE",
    stationId: "bse",
    stationName: "Seddin Rbf",
    region: "Ost",
    coordinates: [52.29164, 12.98497],
    trainLength: 610,
    totalWeight: 1650,
    numberOfWagons: 28,
    customerReference: "REF-MET-2024-SED-0081",
    requestType: RequestType.PERSONNEL_ONLY,
    existingLocomotive: "BR 185 Traxx",
    traction: TractionType.AC_15KV,
    destinationStation: "Leipzig/Halle",
    destinationOperatingPoint: "LFLU",
    destinationCoordinates: [51.42335, 12.22342],
    requiredDeparture: "2024-12-15T16:00:00",
    requiredArrival: "2024-12-15T20:30:00",
    parkedFrom: "2024-12-15T11:00:00",
    expectedParkedUntil: "2024-12-16T02:00:00",
    status: TrainRequestStatus.AVAILABLE,
    publishedAt: "2024-12-15T11:15:00",
    publishedBy: "usr-005",
    publisherCompany: "METRANS Rail Deutschland",
    bidsCount: 2,
  },
  {
    id: "TR-006",
    trainNumber: "CS 87219",
    operatingPoint: "HSR",
    stationId: "hsr",
    stationName: "Seelze Rbf",
    region: "Nord",
    coordinates: [52.38917, 9.6105],
    trainLength: 480,
    totalWeight: 980,
    numberOfWagons: 18,
    customerReference: "REF-RDX-2024-SLZ-1190",
    requestType: RequestType.LOCOMOTIVE_AND_PERSONNEL,
    locomotiveRequirement: LocomotiveRequirement.ANY_SUITABLE,
    traction: TractionType.AC_15KV,
    destinationStation: "Gremberg Rbf",
    destinationOperatingPoint: "KG",
    destinationCoordinates: [50.90008, 7.04626],
    requiredDeparture: "2024-12-15T17:30:00",
    requiredArrival: "2024-12-16T01:00:00",
    parkedFrom: "2024-12-15T12:00:00",
    expectedParkedUntil: "2024-12-16T12:00:00",
    status: TrainRequestStatus.AVAILABLE,
    publishedAt: "2024-12-15T12:20:00",
    publishedBy: "usr-006",
    publisherCompany: "Raildox GmbH & Co. KG",
    bidsCount: 0,
  },
];
