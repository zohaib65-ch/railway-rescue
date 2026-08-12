import { z } from "zod";

export const trainRequestSchema = z.object({
  trainNumber: z
    .string()
    .min(1, "Train number is required")
    .max(20, "Maximum 20 characters"),
  operatingPoint: z
    .string()
    .min(1, "Operating Point / RL100 is required")
    .max(10, "Maximum 10 characters"),
  trainLength: z
    .number({ required_error: "Train length is required", invalid_type_error: "Must be a number" })
    .positive("Must be greater than 0")
    .max(1000, "Maximum 1000m"),
  totalWeight: z
    .number({ required_error: "Total weight is required", invalid_type_error: "Must be a number" })
    .positive("Must be greater than 0")
    .max(10000, "Maximum 10000t"),
  numberOfWagons: z
    .number({ required_error: "Number of wagons is required", invalid_type_error: "Must be a number" })
    .int("Must be a whole number")
    .positive("Must be at least 1")
    .max(100, "Maximum 100 wagons"),
  customerReference: z
    .string()
    .min(1, "Customer reference is required")
    .max(50, "Maximum 50 characters"),
  traction: z.enum(["15 kV AC", "Diesel"], {
    required_error: "Traction type is required",
  }),
  destinationStation: z
    .string()
    .min(1, "Destination station is required")
    .max(100, "Maximum 100 characters"),
  requiredEta: z
    .string()
    .min(1, "Required ETA is required"),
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
