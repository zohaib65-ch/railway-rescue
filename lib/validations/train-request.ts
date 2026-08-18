import { z } from "zod";

export const trainRequestSchema = z.object({
  trainNumber: z
    .string()
    .min(1, "Train number is required")
    .max(30, "Maximum 30 characters"),
  operatingPoint: z
    .string()
    .min(1, "Operating Point / DS100 is required")
    .max(20, "Maximum 20 characters"),
  destinationStation: z
    .string()
    .min(1, "Destination station is required")
    .max(100, "Maximum 100 characters"),
  destinationOperatingPoint: z
    .string()
    .max(20, "Maximum 20 characters")
    .optional(),
  
  // Request Type & Locomotive Requirement
  requestType: z.enum(
    ["LOCOMOTIVE_AND_PERSONNEL", "PERSONNEL_ONLY", "LOCOMOTIVE_ONLY"],
    { required_error: "Request type is required" }
  ),
  locomotiveRequirement: z
    .enum(["ELECTRIC", "DIESEL_VLOK", "DUAL_MODE", "ANY_SUITABLE"])
    .optional(),
  existingLocomotive: z
    .string()
    .max(50, "Maximum 50 characters")
    .optional(),

  // Train specs
  trainLength: z
    .number({ required_error: "Train length is required", invalid_type_error: "Must be a number" })
    .positive("Must be greater than 0")
    .max(1500, "Maximum 1500m"),
  totalWeight: z
    .number({ required_error: "Total weight is required", invalid_type_error: "Must be a number" })
    .positive("Must be greater than 0")
    .max(15000, "Maximum 15000t"),
  numberOfWagons: z
    .number({ required_error: "Number of wagons is required", invalid_type_error: "Must be a number" })
    .int("Must be a whole number")
    .positive("Must be at least 1")
    .max(100, "Maximum 100 wagons"),
  traction: z.enum(["15 kV AC", "Diesel"], {
    required_error: "Traction type is required",
  }),
  
  // Timing fields
  parkedFrom: z
    .string()
    .min(1, "Available/Parked from date & time is required"),
  expectedParkedUntil: z
    .string()
    .min(1, "Expected parked until date & time is required"),
  requiredDeparture: z
    .string()
    .min(1, "Required departure (ETD) is required"),
  requiredArrival: z
    .string()
    .min(1, "Required arrival (ETA) is required"),

  customerReference: z
    .string()
    .min(1, "Customer reference is required")
    .max(50, "Maximum 50 characters"),
});

export type TrainRequestFormData = z.infer<typeof trainRequestSchema>;

export const bidSchema = z.object({
  priceOffer: z
    .number({ required_error: "Price is required", invalid_type_error: "Must be a number" })
    .positive("Price must be greater than 0")
    .max(100000, "Maximum €100,000"),
  locomotiveDetails: z
    .string()
    .min(5, "Locomotive details are required")
    .max(500, "Maximum 500 characters"),
  driverEta: z
    .string()
    .min(1, "Driver ETA is required")
    .max(50, "Maximum 50 characters"),
});

export type BidFormData = z.infer<typeof bidSchema>;
