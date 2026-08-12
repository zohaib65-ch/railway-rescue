// ============================================================
// Mock Bid Data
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
    bidderCompany: "FlixTrain GmbH",
    bidderEvuCode: "FLX",
    priceOffer: 4200,
    locomotiveDetails: "BR 193 Vectron, available at Hamburg-Altona depot",
    driverEta: "45 minutes",
    status: BidStatus.PENDING,
    submittedAt: "2024-12-15T09:00:00",
  },
  {
    id: "BID-002",
    trainRequestId: "TR-001",
    bidderId: "usr-006",
    bidderCompany: "Northrail GmbH",
    bidderEvuCode: "NR",
    priceOffer: 3800,
    locomotiveDetails: "BR 185, en route from Hannover",
    driverEta: "1h 20min",
    status: BidStatus.PENDING,
    submittedAt: "2024-12-15T09:15:00",
  },
  {
    id: "BID-003",
    trainRequestId: "TR-002",
    bidderId: "usr-002",
    bidderCompany: "FlixTrain GmbH",
    bidderEvuCode: "FLX",
    priceOffer: 3500,
    locomotiveDetails: "BR 182, stationed at Köln-Deutz",
    driverEta: "20 minutes",
    status: BidStatus.PENDING,
    submittedAt: "2024-12-15T10:00:00",
  },
  {
    id: "BID-004",
    trainRequestId: "TR-002",
    bidderId: "usr-007",
    bidderCompany: "RailPool GmbH",
    bidderEvuCode: "RP",
    priceOffer: 3200,
    locomotiveDetails: "BR 193, available immediately at Cologne main yard",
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
    priceOffer: 3650,
    locomotiveDetails: "ES 64 F4, transit from Aachen",
    driverEta: "55 minutes",
    status: BidStatus.PENDING,
    submittedAt: "2024-12-15T11:00:00",
  },
  {
    id: "BID-006",
    trainRequestId: "TR-005",
    bidderId: "usr-002",
    bidderCompany: "FlixTrain GmbH",
    bidderEvuCode: "FLX",
    priceOffer: 2800,
    locomotiveDetails: "BR 193, at München-Laim",
    driverEta: "15 minutes",
    status: BidStatus.PENDING,
    submittedAt: "2024-12-15T11:30:00",
  },
];
