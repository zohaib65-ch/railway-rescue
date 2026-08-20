// ============================================================
// Mock Bid Data — Freight Rescue
// ============================================================

import { BidStatus } from "@/lib/constants/status";

export interface Bid {
  id: string;
  trainRequestId: string;
  bidderId: string;
  bidderCompany: string;
  bidderEvuCode: string;
  priceOffer: number;
  locomotiveDetails: string;
  driverEta: string;
  status: BidStatus;
  submittedAt: string;
}

export const MOCK_BIDS: Bid[] = [
  {
    id: "BID-001",
    trainRequestId: "TR-001",
    bidderId: "usr-002",
    bidderCompany: "Railpool GmbH",
    bidderEvuCode: "RPOOL",
    priceOffer: 4200,
    locomotiveDetails: "BR 193 Vectron AC/DC, available at Maschen Depot",
    driverEta: "45 minutes",
    status: BidStatus.PENDING,
    submittedAt: "2024-12-15T09:00:00",
  },
  {
    id: "TR-001-B2",
    trainRequestId: "TR-001",
    bidderId: "usr-006",
    bidderCompany: "Northrail GmbH",
    bidderEvuCode: "NR",
    priceOffer: 3800,
    locomotiveDetails: "BR 185 Traxx, en route from Hannover-Nordstadt",
    driverEta: "1h 15min",
    status: BidStatus.PENDING,
    submittedAt: "2024-12-15T09:15:00",
  },
  {
    id: "BID-003",
    trainRequestId: "TR-002",
    bidderId: "usr-003",
    bidderCompany: "Captrain Deutschland",
    bidderEvuCode: "CAP",
    priceOffer: 1850,
    locomotiveDetails: "Certified Driver for BR 193 Vectron, stationed at Köln Eifeltor",
    driverEta: "20 minutes",
    status: BidStatus.PENDING,
    submittedAt: "2024-12-15T10:00:00",
  },
  {
    id: "BID-004",
    trainRequestId: "TR-002",
    bidderId: "usr-007",
    bidderCompany: "Lokomotion GmbH",
    bidderEvuCode: "LM",
    priceOffer: 1950,
    locomotiveDetails: "2-man driver crew available immediately at Köln-Gremberg",
    driverEta: "30 minutes",
    status: BidStatus.PENDING,
    submittedAt: "2024-12-15T10:30:00",
  },
  {
    id: "BID-005",
    trainRequestId: "TR-002",
    bidderId: "usr-008",
    bidderCompany: "MRCE Dispolok",
    bidderEvuCode: "MRCE",
    priceOffer: 2100,
    locomotiveDetails: "Trained engineer & pilot driver on standby Aachen West",
    driverEta: "50 minutes",
    status: BidStatus.PENDING,
    submittedAt: "2024-12-15T11:00:00",
  },
  {
    id: "BID-006",
    trainRequestId: "TR-005",
    bidderId: "usr-002",
    bidderCompany: "Railpool GmbH",
    bidderEvuCode: "RPOOL",
    priceOffer: 1600,
    locomotiveDetails: "Driver qualified for BR 185, at Berlin-Rummelsburg",
    driverEta: "35 minutes",
    status: BidStatus.PENDING,
    submittedAt: "2024-12-15T11:30:00",
  },
  {
    id: "BID-007",
    trainRequestId: "TR-007",
    bidderId: "usr-002",
    bidderCompany: "Railpool GmbH",
    bidderEvuCode: "RPOOL",
    priceOffer: 1750,
    locomotiveDetails: "Driver qualified for BR 187, stationed at Hamburg-Harburg",
    driverEta: "25 minutes",
    status: BidStatus.PENDING,
    submittedAt: "2024-12-15T13:30:00",
  },
  {
    id: "BID-008",
    trainRequestId: "TR-008",
    bidderId: "usr-006",
    bidderCompany: "Northrail GmbH",
    bidderEvuCode: "NR",
    priceOffer: 4600,
    locomotiveDetails: "BR 186 Bombardier TRAXX MS available in Bremen",
    driverEta: "1h 10min",
    status: BidStatus.PENDING,
    submittedAt: "2024-12-15T15:00:00",
  },
  {
    id: "BID-009",
    trainRequestId: "TR-009",
    bidderId: "usr-003",
    bidderCompany: "Captrain Deutschland",
    bidderEvuCode: "CAP",
    priceOffer: 3200,
    locomotiveDetails: "Class 66 Diesel Locomotive with driver in Oberhausen",
    driverEta: "40 minutes",
    status: BidStatus.PENDING,
    submittedAt: "2024-12-15T12:45:00",
  },
];
