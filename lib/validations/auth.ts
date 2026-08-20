import { z } from "zod";

// ── Login Schema ──
export const loginSchema = z.object({
  emailOrCode: z
    .string()
    .min(1, "Email or EVU Operating Code is required")
    .max(100, "Maximum 100 characters"),
  password: z
    .string()
    .min(1, "Password is required")
    .max(128, "Maximum 128 characters"),
  rememberSession: z.boolean(),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// ── 2FA Schema ──
export const twoFactorSchema = z.object({
  code: z
    .string()
    .length(6, "Code must be exactly 6 digits")
    .regex(/^\d{6}$/, "Code must contain only digits"),
});

export type TwoFactorFormData = z.infer<typeof twoFactorSchema>;

// ── Registration Schema ──
export const registrationStep1Schema = z.object({
  accountType: z.enum(["EVU", "WTU"], {
    required_error: "Please select an account type",
  }),
});

export const registrationStep2Schema = z.object({
  corporateName: z
    .string()
    .min(2, "Corporate name is required")
    .max(200, "Maximum 200 characters"),
  taxId: z
    .string()
    .min(1, "Tax ID / Commercial Register Number is required")
    .max(50, "Maximum 50 characters"),
  railwayOperatingCode: z
    .string()
    .max(20, "Maximum 20 characters")
    .optional()
    .or(z.literal("")),
  headquartersAddress: z
    .string()
    .min(5, "Operating headquarters address is required")
    .max(500, "Maximum 500 characters"),
});

export const registrationStep3Schema = z.object({
  documents: z
    .array(
      z.object({
        name: z.string(),
        size: z.number().max(10 * 1024 * 1024, "File must be under 10MB"),
        type: z.string(),
        status: z.enum(["uploading", "success", "error"]),
      })
    )
    .min(1, "At least one document is required"),
});

export const registrationStep4Schema = z.object({
  dispatcherName: z
    .string()
    .min(2, "Dispatcher name is required")
    .max(100, "Maximum 100 characters"),
  directPhone: z
    .string()
    .min(6, "Phone number is required")
    .max(20, "Maximum 20 characters")
    .regex(/^[+\d\s()-]+$/, "Invalid phone number format"),
  corporateEmail: z
    .string()
    .email("Invalid email address")
    .max(100, "Maximum 100 characters"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Maximum 128 characters")
    .regex(/[A-Z]/, "Must contain at least one uppercase letter")
    .regex(/[a-z]/, "Must contain at least one lowercase letter")
    .regex(/[0-9]/, "Must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Must contain at least one special character"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type RegistrationStep1Data = z.infer<typeof registrationStep1Schema>;
export type RegistrationStep2Data = z.infer<typeof registrationStep2Schema>;
export type RegistrationStep3Data = z.infer<typeof registrationStep3Schema>;
export type RegistrationStep4Data = z.infer<typeof registrationStep4Schema>;

// ── Password Recovery Schema ──
export const passwordRecoverySchema = z.object({
  emailOrCode: z
    .string()
    .min(1, "Corporate email or EVU code is required")
    .max(100, "Maximum 100 characters"),
});

export type PasswordRecoveryFormData = z.infer<typeof passwordRecoverySchema>;

// ── Password Reset Schema ──
export const passwordResetSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(128, "Maximum 128 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/[a-z]/, "Must contain at least one lowercase letter")
      .regex(/[0-9]/, "Must contain at least one number")
      .regex(/[^A-Za-z0-9]/, "Must contain at least one special character"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type PasswordResetFormData = z.infer<typeof passwordResetSchema>;

// ── Change Password Schema ──
export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(128, "Maximum 128 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/[a-z]/, "Must contain at least one lowercase letter")
      .regex(/[0-9]/, "Must contain at least one number")
      .regex(/[^A-Za-z0-9]/, "Must contain at least one special character"),
    confirmNewPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "New passwords do not match",
    path: ["confirmNewPassword"],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: "New password must be different from current password",
    path: ["newPassword"],
  });

export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;
