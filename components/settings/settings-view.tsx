"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Bell,
  Lock,
  Globe,
  Building2,
  User,
  Shield,
  CheckCircle,
  Loader2,
  Eye,
  EyeOff,
  KeyRound,
  Laptop,
} from "lucide-react";
import { changePasswordSchema, type ChangePasswordFormData } from "@/lib/validations/auth";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function SettingsView() {
  const [activeTab, setActiveTab] = useState<"profile" | "security" | "notifications">("profile");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [passwordUpdated, setPasswordUpdated] = useState(false);
  const [twoFactorConfigured, setTwoFactorConfigured] = useState(false);

  // Password visibility toggles
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    reset: resetPasswordForm,
    formState: { errors: passwordErrors, isSubmitting: isUpdatingPassword },
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const onPasswordSubmit = async (data: ChangePasswordFormData) => {
    console.log("Changing password for user...", data);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setPasswordUpdated(true);
    resetPasswordForm();
    setTimeout(() => setPasswordUpdated(false), 4000);
  };

  return (
    <div className="space-y-5 sm:space-y-6 bg-[#edf1f5] p-3.5 sm:p-5 lg:p-6 min-h-screen">
      {/* Top Header */}
      <PageHeader
        title="Settings & Preferences"
        description="Manage your organization profile, security credentials, and live platform notification preferences"
      />

      {/* ──────────── CONSISTENT APP TAB SWITCHER ──────────── */}
      <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 sm:p-1.5 shadow-2xs w-full sm:w-fit overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab("profile")}
          className={`flex items-center gap-2 rounded-lg px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "profile"
              ? "bg-[#0f172a] text-white shadow-2xs"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <User className="h-4 w-4" />
          Profile
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("security")}
          className={`flex items-center gap-2 rounded-lg px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "security"
              ? "bg-[#0f172a] text-white shadow-2xs"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <Lock className="h-4 w-4" />
          Security
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("notifications")}
          className={`flex items-center gap-2 rounded-lg px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "notifications"
              ? "bg-[#0f172a] text-white shadow-2xs"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <Bell className="h-4 w-4" />
          Notifications
        </button>
      </div>

      {/* ──────────── TAB CONTENTS ──────────── */}

      {/* ── PROFILE TAB ── */}
      {activeTab === "profile" && (
        <div className="space-y-5 animate-in fade-in duration-200">
          <Card className="border-slate-200 bg-white shadow-2xs rounded-xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 bg-slate-50/70 p-4 sm:p-5">
              <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#2b79ff]" /> Organization Details
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Official railway enterprise details verified by DB InfraGO network governance.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="companyName" className="text-xs font-semibold text-slate-700">Company Name</Label>
                  <Input id="companyName" defaultValue="Deutsche Bahn AG" className="bg-white" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="evuCode" className="text-xs font-semibold text-slate-700">EVU Operating Code</Label>
                  <Input id="evuCode" defaultValue="DB" disabled className="bg-slate-100 opacity-75 font-mono" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="address" className="text-xs font-semibold text-slate-700">Headquarters Address</Label>
                <Input id="address" defaultValue="Potsdamer Platz 2, 10785 Berlin" className="bg-white" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-2xs rounded-xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 bg-slate-50/70 p-4 sm:p-5">
              <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
                <User className="h-4 w-4 text-[#2b79ff]" /> Contact Information
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Primary dispatcher responsible for operational takeover bids and rescue alerts.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="dispatcherName" className="text-xs font-semibold text-slate-700">Dispatcher Name</Label>
                  <Input id="dispatcherName" defaultValue="Hans Müller" className="bg-white" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone" className="text-xs font-semibold text-slate-700">Direct Phone</Label>
                  <Input id="phone" defaultValue="+49 30 1234 5678" className="bg-white font-mono" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs font-semibold text-slate-700">Corporate Email</Label>
                <Input id="email" type="email" defaultValue="h.mueller@db.de" className="bg-white font-mono" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-2xs rounded-xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 bg-slate-50/70 p-4 sm:p-5">
              <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Globe className="h-4 w-4 text-[#2b79ff]" /> Platform Preferences
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Localization, time zone, and language standards.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-slate-700">Language</Label>
                  <Select defaultValue="en">
                    <SelectTrigger className="bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">🇬🇧 English</SelectItem>
                      <SelectItem value="de">🇩🇪 Deutsch</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-slate-700">Time Zone</Label>
                  <Select defaultValue="cet">
                    <SelectTrigger className="bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cet">CET (Berlin, UTC+1)</SelectItem>
                      <SelectItem value="utc">UTC (Coordinated Universal Time)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center gap-3 pt-1">
            <Button
              onClick={handleSave}
              disabled={isSaving}
              className="bg-[#2b79ff] text-white hover:bg-[#1f69ea] font-semibold text-xs sm:text-sm h-10 px-5 cursor-pointer shadow-2xs"
            >
              {isSaving ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Saving Changes...
                </span>
              ) : saved ? (
                <span className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" /> Changes Saved!
                </span>
              ) : (
                "Save Profile Changes"
              )}
            </Button>
          </div>
        </div>
      )}

      {/* ── SECURITY TAB ── */}
      {activeTab === "security" && (
        <div className="space-y-5 max-w-4xl animate-in fade-in duration-200">
          {/* Change Password Card */}
          <Card className="border-slate-200 bg-white shadow-2xs rounded-xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 bg-slate-50/70 p-4 sm:p-5">
              <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Lock className="h-4 w-4 text-[#2b79ff]" /> Change Password
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Update your password regularly to keep your railway dispatch credentials protected.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 sm:p-5">
              <form onSubmit={handlePasswordSubmit(onPasswordSubmit)} className="space-y-4 max-w-lg">
                {/* Current Password */}
                <div className="space-y-1.5">
                  <Label htmlFor="currentPassword" className="text-xs font-semibold text-slate-700">
                    Current Password <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      id="currentPassword"
                      type={showCurrent ? "text" : "password"}
                      placeholder="Enter your current password"
                      className="pr-10 bg-white"
                      {...registerPassword("currentPassword")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrent(!showCurrent)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer p-0.5"
                      tabIndex={-1}
                    >
                      {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {passwordErrors.currentPassword && (
                    <p className="text-xs text-destructive mt-1">{passwordErrors.currentPassword.message}</p>
                  )}
                </div>

                {/* New Password */}
                <div className="space-y-1.5">
                  <Label htmlFor="newPassword" className="text-xs font-semibold text-slate-700">
                    New Password <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      id="newPassword"
                      type={showNew ? "text" : "password"}
                      placeholder="Enter new password (min. 8 characters)"
                      className="pr-10 bg-white"
                      {...registerPassword("newPassword")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowNew(!showNew)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer p-0.5"
                      tabIndex={-1}
                    >
                      {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {passwordErrors.newPassword ? (
                    <p className="text-xs text-destructive mt-1">{passwordErrors.newPassword.message}</p>
                  ) : (
                    <p className="text-[11px] text-slate-500">
                      Must contain min. 8 chars, 1 uppercase, 1 lowercase, 1 number, and 1 special symbol.
                    </p>
                  )}
                </div>

                {/* Confirm New Password */}
                <div className="space-y-1.5">
                  <Label htmlFor="confirmNewPassword" className="text-xs font-semibold text-slate-700">
                    Confirm New Password <span className="text-destructive">*</span>
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmNewPassword"
                      type={showConfirm ? "text" : "password"}
                      placeholder="Re-enter new password to confirm"
                      className="pr-10 bg-white"
                      {...registerPassword("confirmNewPassword")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer p-0.5"
                      tabIndex={-1}
                    >
                      {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {passwordErrors.confirmNewPassword && (
                    <p className="text-xs text-destructive mt-1">{passwordErrors.confirmNewPassword.message}</p>
                  )}
                </div>

                {/* Submit & Success */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button
                    type="submit"
                    disabled={isUpdatingPassword}
                    className="bg-[#2b79ff] text-white hover:bg-[#1f69ea] font-semibold text-xs sm:text-sm h-10 px-4 cursor-pointer shadow-2xs"
                  >
                    {isUpdatingPassword ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Updating Password...
                      </>
                    ) : (
                      <>
                        <KeyRound className="mr-2 h-4 w-4" />
                        Update Password
                      </>
                    )}
                  </Button>

                  {passwordUpdated && (
                    <div className="flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-xs font-semibold text-emerald-700 animate-in fade-in">
                      <CheckCircle className="h-4 w-4 text-emerald-600" />
                      Password updated successfully!
                    </div>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          {/* 2FA Card */}
          <Card className="border-slate-200 bg-white shadow-2xs rounded-xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 bg-slate-50/70 p-4 sm:p-5">
              <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Shield className="h-4 w-4 text-[#2b79ff]" /> Two-Factor Authentication (2FA)
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Add an extra layer of protection to your railway dispatch account via TOTP authenticator.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Authenticator App (TOTP)</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {twoFactorConfigured
                      ? "Authenticator app is configured and active for this account."
                      : "Use an app like Google Authenticator, Microsoft Authenticator, or 1Password."}
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-slate-300 font-semibold text-xs h-9 cursor-pointer self-start sm:self-auto"
                  onClick={() => setTwoFactorConfigured((value) => !value)}
                >
                  {twoFactorConfigured ? "Reconfigure App" : "Configure 2FA"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Active Sessions Card */}
          <Card className="border-slate-200 bg-white shadow-2xs rounded-xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 bg-slate-50/70 p-4 sm:p-5">
              <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Laptop className="h-4 w-4 text-[#2b79ff]" /> Active Sessions
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Manage your active workstation sessions and IP security locks.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 sm:p-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
                  <div>
                    <p className="font-bold text-slate-900">Current Workstation Session</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">macOS • Chrome 128 • Berlin Dispatch Office, DE</p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-700 bg-emerald-100/70 border border-emerald-200 px-2 py-0.5 rounded-full text-[11px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    Active
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ── NOTIFICATIONS TAB ── */}
      {activeTab === "notifications" && (
        <div className="space-y-5 max-w-4xl animate-in fade-in duration-200">
          <Card className="border-slate-200 bg-white shadow-2xs rounded-xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 bg-slate-50/70 p-4 sm:p-5">
              <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Bell className="h-4 w-4 text-[#2b79ff]" /> Live Platform Notification Preferences
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Configure real-time alerts for incoming bids, reservation countdown locks, and dispatch updates.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 sm:p-5 space-y-4">
              {[
                { label: "New bids on your published requests", description: "Get instantly notified when EVUs submit takeover bids on your stranded freight trains" },
                { label: "Bid accepted notifications", description: "Receive immediate confirmation when your takeover bid is accepted by the publishing EVU" },
                { label: "Reservation lock warnings", description: "High-priority alert when your 10-minute concurrency lock is within 2 minutes of expiry" },
                { label: "Technical service updates (WTÜ)", description: "Real-time updates on wagon inspections and brake tests within your operational radius" },
                { label: "DB InfraGO Network announcements", description: "Platform-wide operational updates, track closures, and administrator alerts" },
              ].map((pref) => (
                <div key={pref.label} className="flex items-start justify-between gap-4 py-2 border-b border-slate-100 last:border-0">
                  <div className="space-y-0.5">
                    <p className="text-xs sm:text-sm font-semibold text-slate-900">{pref.label}</p>
                    <p className="text-[11px] sm:text-xs text-slate-500">{pref.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-9 h-5 bg-slate-200 rounded-full peer peer-checked:bg-[#2b79ff] transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full shadow-2xs" />
                  </label>
                </div>
              ))}

              <div className="pt-2">
                <Button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="bg-[#2b79ff] text-white hover:bg-[#1f69ea] font-semibold text-xs sm:text-sm h-10 px-5 cursor-pointer shadow-2xs"
                >
                  {isSaving ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" /> Saving Preferences...
                    </span>
                  ) : saved ? (
                    <span className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4" /> Preferences Saved!
                    </span>
                  ) : (
                    "Save Notification Preferences"
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
