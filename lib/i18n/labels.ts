// ============================================================
// Centralized UI Labels — Railway Rescue Platform V1
// ============================================================
// Architecture for DE/EN internationalization.
// Currently provides EN strings with DE as secondary.
// Can be extended to a full i18n solution (next-intl, etc.)

export type Locale = "en" | "de";

const labels = {
  // ── Platform ──
  "platform.name": { en: "Railway Rescue", de: "Railway Rescue" },
  "platform.subtitle": { en: "Rescue Platform V1", de: "Rettungsplattform V1" },
  "platform.company": { en: "morail", de: "morail" },

  // ── Auth ──
  "auth.login.title": { en: "Platform Login", de: "Plattform-Anmeldung" },
  "auth.login.subtitle": { en: "Sign in to the Railway Rescue Platform", de: "Melden Sie sich bei der Railway Rescue Plattform an" },
  "auth.login.email": { en: "Email / EVU Operating Code", de: "E-Mail / EVU-Betriebscode" },
  "auth.login.password": { en: "Password", de: "Passwort" },
  "auth.login.remember": { en: "Remember Session (8 Hrs)", de: "Sitzung merken (8 Std.)" },
  "auth.login.submit": { en: "Sign In", de: "Anmelden" },
  "auth.login.register": { en: "Register your organization", de: "Registrieren Sie Ihre Organisation" },
  "auth.login.forgot": { en: "Forgot password?", de: "Passwort vergessen?" },
  "auth.login.pending": { en: "Your registration is pending administrator approval.", de: "Ihre Registrierung wartet auf Administratorgenehmigung." },
  "auth.login.invalid": { en: "Invalid credentials. Please try again.", de: "Ungültige Anmeldedaten. Bitte versuchen Sie es erneut." },
  "auth.login.suspended": { en: "Your account has been suspended. Contact support.", de: "Ihr Konto wurde gesperrt. Kontaktieren Sie den Support." },
  "auth.2fa.title": { en: "Two-Factor Authentication", de: "Zwei-Faktor-Authentifizierung" },
  "auth.2fa.subtitle": { en: "Enter the 6-digit code from your authenticator app", de: "Geben Sie den 6-stelligen Code Ihrer Authenticator-App ein" },
  "auth.register.title": { en: "Organization Registration", de: "Organisationsregistrierung" },
  "auth.register.success": { en: "Registration submitted successfully. Pending Administrator Verification.", de: "Registrierung erfolgreich eingereicht. Wartet auf Administratorverifizierung." },
  "auth.forgot.title": { en: "Password Recovery", de: "Passwort-Wiederherstellung" },
  "auth.reset.title": { en: "Reset Password", de: "Passwort zurücksetzen" },

  // ── Navigation ──
  "nav.dashboard": { en: "Dashboard", de: "Dashboard" },
  "nav.network": { en: "Network Map", de: "Netzwerkkarte" },
  "nav.trains": { en: "Stranded Trains", de: "Gestrandete Züge" },
  "nav.publish": { en: "Publish Request", de: "Anfrage veröffentlichen" },
  "nav.technical": { en: "Technical Services", de: "Technische Dienste" },
  "nav.admin": { en: "Admin", de: "Verwaltung" },
  "nav.registrations": { en: "Registrations", de: "Registrierungen" },
  "nav.references": { en: "Customer References", de: "Kundenreferenzen" },
  "nav.audit": { en: "Audit Log", de: "Prüfprotokoll" },
  "nav.archive": { en: "Archive", de: "Archiv" },
  "nav.settings": { en: "Settings", de: "Einstellungen" },
  "nav.logout": { en: "Sign Out", de: "Abmelden" },

  // ── Train Requests ──
  "train.number": { en: "Train Number", de: "Zugnummer" },
  "train.location": { en: "Operating Point / RL100", de: "Betriebsstelle / RL100" },
  "train.length": { en: "Train Length (m)", de: "Zuglänge (m)" },
  "train.weight": { en: "Total Weight (t)", de: "Gesamtgewicht (t)" },
  "train.wagons": { en: "Number of Wagons", de: "Anzahl Wagen" },
  "train.reference": { en: "Customer Reference", de: "Kundenreferenz" },
  "train.traction": { en: "Traction", de: "Traktion" },
  "train.destination": { en: "Destination Station", de: "Zielbahnhof" },
  "train.eta": { en: "Required ETA", de: "Erforderliche Ankunftszeit" },
  "train.publish": { en: "Publish Request to Network", de: "Anfrage im Netzwerk veröffentlichen" },
  "train.draft": { en: "Save Draft", de: "Entwurf speichern" },
  "train.cancel": { en: "Cancel Request", de: "Anfrage stornieren" },
  "train.reference.locked": { en: "Customer reference is locked and visible only to authorized parties.", de: "Kundenreferenz ist gesperrt und nur für autorisierte Parteien sichtbar." },

  // ── Bidding ──
  "bid.place": { en: "Place Takeover Bid", de: "Übernahmegebot abgeben" },
  "bid.price": { en: "Price Offer (€)", de: "Preisangebot (€)" },
  "bid.locomotive": { en: "Available Locomotive Details", de: "Verfügbare Lokomotivdetails" },
  "bid.driverEta": { en: "Driver ETA", de: "Fahrer-Ankunftszeit" },
  "bid.submit": { en: "Submit Bid", de: "Gebot abgeben" },
  "bid.accept": { en: "Accept Offer", de: "Angebot annehmen" },
  "bid.reject": { en: "Reject Offer", de: "Angebot ablehnen" },

  // ── WTU ──
  "wtu.radius": { en: "Operational Radius", de: "Betriebsradius" },
  "wtu.request": { en: "Request Technical Service", de: "Technischen Dienst anfordern" },
  "wtu.offer": { en: "Submit Service Offer", de: "Serviceangebot einreichen" },
  "wtu.dispatched": { en: "Offer Accepted — Contractor Dispatched", de: "Angebot angenommen — Auftragnehmer entsandt" },

  // ── Admin ──
  "admin.approve": { en: "Approve", de: "Genehmigen" },
  "admin.reject": { en: "Reject", de: "Ablehnen" },
  "admin.pending": { en: "Pending Registrations", de: "Ausstehende Registrierungen" },

  // ── Empty States ──
  "empty.trains": { en: "No stranded trains match your filters.", de: "Keine gestrandeten Züge entsprechen Ihren Filtern." },
  "empty.bids": { en: "No bids have been received yet.", de: "Es sind noch keine Gebote eingegangen." },
  "empty.services": { en: "No service requests are currently within your operational radius.", de: "Derzeit befinden sich keine Serviceanfragen in Ihrem Betriebsradius." },
  "empty.registrations": { en: "No pending registrations.", de: "Keine ausstehenden Registrierungen." },
  "empty.archive": { en: "No archived requests found.", de: "Keine archivierten Anfragen gefunden." },
  "empty.audit": { en: "No audit events found.", de: "Keine Prüfereignisse gefunden." },

  // ── Corporate ──
  "corporate.hero.title": { en: "Railway Operations, Simplified", de: "Bahnbetrieb, vereinfacht" },
  "corporate.hero.cta": { en: "B2B SaaS Portal Login", de: "B2B SaaS Portal Anmeldung" },
  "corporate.freight.title": { en: "Freight Inquiry", de: "Frachtanfrage" },
  "corporate.careers.title": { en: "Careers", de: "Karriere" },

  // ── Common ──
  "common.loading": { en: "Loading...", de: "Laden..." },
  "common.error": { en: "Something went wrong", de: "Etwas ist schiefgelaufen" },
  "common.retry": { en: "Try Again", de: "Erneut versuchen" },
  "common.save": { en: "Save", de: "Speichern" },
  "common.cancel": { en: "Cancel", de: "Abbrechen" },
  "common.confirm": { en: "Confirm", de: "Bestätigen" },
  "common.search": { en: "Search...", de: "Suchen..." },
  "common.filter": { en: "Filter", de: "Filtern" },
  "common.noResults": { en: "No results found", de: "Keine Ergebnisse gefunden" },
} as const;

export type LabelKey = keyof typeof labels;

/**
 * Get a label by key and locale
 */
export function t(key: LabelKey, locale: Locale = "en"): string {
  const entry = labels[key];
  return entry?.[locale] ?? key;
}

/**
 * Get all labels for a locale (useful for passing to client components)
 */
export function getLabels(locale: Locale = "en"): Record<LabelKey, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(labels)) {
    result[key] = value[locale] ?? key;
  }
  return result as Record<LabelKey, string>;
}

export default labels;
