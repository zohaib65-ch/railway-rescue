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
  "nav.operations": { en: "Operations", de: "Betrieb" },
  "nav.administration": { en: "Administration", de: "Verwaltung" },

  // ── Train Requests ──
  "train.number": { en: "Train Number", de: "Zugnummer" },
  "train.location": { en: "Operating Point / DS100", de: "Betriebsstelle / DS100" },
  "train.length": { en: "Train Length (m)", de: "Zuglänge (m)" },
  "train.weight": { en: "Total Weight (t)", de: "Gesamtgewicht (t)" },
  "train.wagons": { en: "Number of Wagons", de: "Anzahl Wagen" },
  "train.reference": { en: "Customer Reference", de: "Kundenreferenz" },
  "train.traction": { en: "Traction", de: "Traktion" },
  "train.destination": { en: "Destination Station", de: "Zielbahnhof" },
  "train.destDs100": { en: "Destination DS100", de: "Ziel-DS100" },
  "train.requestType": { en: "Request Type", de: "Anfragetyp" },
  "train.locoReq": { en: "Locomotive Requirement", de: "Lokomotivanforderung" },
  "train.existingLoco": { en: "Existing Locomotive", de: "Vorhandene Lokomotive" },
  "train.eta": { en: "Required Arrival (ETA)", de: "Erforderliche Ankunft (ETA)" },
  "train.etd": { en: "Required Departure (ETD)", de: "Erforderliche Abfahrt (ETD)" },
  "train.parkedFrom": { en: "Available / Parked From", de: "Verfügbar / Abgestellt von" },
  "train.parkedUntil": { en: "Expected Parked Until", de: "Voraussichtlich abgestellt bis" },
  "train.publish": { en: "Publish Request to Network", de: "Anfrage im Netzwerk veröffentlichen" },
  "train.draft": { en: "Save Draft", de: "Entwurf speichern" },
  "train.cancel": { en: "Cancel Request", de: "Anfrage stornieren" },
  "train.reference.locked": { en: "Customer reference is locked and visible only to authorized parties.", de: "Kundenreferenz ist gesperrt und nur für autorisierte Parteien sichtbar." },

  // ── Main Filters (Per Client Review) ──
  "filter.main": { en: "Requirement Filter", de: "Bedarfsfilter" },
  "filter.all": { en: "ALL", de: "ALLE" },
  "filter.locoPersonnel": { en: "LOCOMOTIVE + PERSONNEL", de: "LOK + PERSONAL" },
  "filter.personnelOnly": { en: "PERSONNEL ONLY", de: "NUR PERSONAL" },
  "filter.locoOnly": { en: "LOCOMOTIVE ONLY", de: "NUR LOKOMOTIVE" },
  "filter.locoReq": { en: "Locomotive", de: "Lok-Typ" },
  "loco.electric": { en: "Electric (15 kV AC)", de: "Elektrisch (15 kV AC)" },
  "loco.diesel": { en: "Diesel (V-Lok)", de: "Diesel (V-Lok)" },
  "loco.dualMode": { en: "Dual-Mode (Hybrid)", de: "Dual-Mode (Hybrid)" },
  "loco.any": { en: "Any Suitable Locomotive", de: "Jede geeignete Lokomotive" },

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

  // ── Global controls ──
  "language": { en: "Language", de: "Sprache" },
  "language.english": { en: "English", de: "Englisch" },
  "language.german": { en: "German", de: "Deutsch" },
  "topbar.date": { en: "Date", de: "Datum" },
  "topbar.region": { en: "Region", de: "Regionalbereich" },
  "topbar.request": { en: "Request", de: "Anforderung" },
  "topbar.selectDate": { en: "Select operational date", de: "Betriebsdatum auswählen" },
  "topbar.today": { en: "Today", de: "Heute" },
  "topbar.previousDay": { en: "Previous day", de: "Vorheriger Tag" },
  "topbar.nextDay": { en: "Next day", de: "Nächster Tag" },
  "topbar.allRegions": { en: "All regions", de: "Alle Regionen" },
  "topbar.all": { en: "All", de: "Alle" },
  "topbar.takeover": { en: "Takeover request", de: "Übernahmeanfrage" },
  "topbar.service": { en: "Technical service", de: "Technischer Dienst" },
  "topbar.assigned": { en: "Assigned only", de: "Nur zugewiesen" },
  "region.nord": { en: "North", de: "Nord" },
  "region.sued": { en: "South", de: "Süd" },
  "region.west": { en: "West", de: "West" },
  "region.ost": { en: "East", de: "Ost" },
  "filter.region": { en: "Region", de: "Region" },
  "filter.traction": { en: "Traction", de: "Traktion" },
  "filter.previousDay": { en: "Previous day", de: "Vorheriger Tag" },
  "filter.nextDay": { en: "Next day", de: "Nächster Tag" },
  "map.title": { en: "Germany Railway Network", de: "Deutsches Eisenbahnnetz" },
  "map.overview": { en: "Schematic overview — {count} active requests", de: "Schematische Übersicht — {count} aktive Anfragen" },
  "status.available": { en: "Available", de: "Verfügbar" },
  "status.reservation": { en: "In Reservation", de: "In Reservierung" },
  "status.assigned": { en: "Assigned", de: "Zugewiesen" },
  "map.emptyTitle": { en: "No requests on this map", de: "Keine Anfragen auf dieser Karte" },
  "map.emptyDescription": { en: "Adjust the region or traction filters to show active stranded-train requests.", de: "Passen Sie Region oder Traktionsfilter an, um aktive gestrandete Zuganfragen anzuzeigen." },
  "map.zoomIn": { en: "Zoom in", de: "Vergrößern" },
  "map.zoomOut": { en: "Zoom out", de: "Verkleinern" },
  "map.resetZoom": { en: "Reset map zoom", de: "Kartenzoom zurücksetzen" },
  "status.cancelled": { en: "Cancelled", de: "Storniert" },
  "status.completed": { en: "Completed", de: "Abgeschlossen" },
  "status.pending": { en: "Pending", de: "Ausstehend" },
  "status.accepted": { en: "Accepted", de: "Angenommen" },
  "status.rejected": { en: "Rejected", de: "Abgelehnt" },
  "status.expired": { en: "Expired", de: "Abgelaufen" },
  "status.pendingReview": { en: "Pending Review", de: "Prüfung ausstehend" },
  "status.approved": { en: "Approved", de: "Genehmigt" },
  "status.open": { en: "Open", de: "Offen" },
  "status.offerSubmitted": { en: "Offer Submitted", de: "Angebot eingereicht" },
  "status.dispatched": { en: "Dispatched", de: "Entsandt" },
  "error.description": { en: "An unexpected error occurred. Please try again or contact support if the problem persists.", de: "Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es erneut oder kontaktieren Sie den Support." },
  "dashboard.title": { en: "Germany railway network overview and stranded train marketplace", de: "Übersicht des deutschen Bahnnetzes und Marktplatz für gestrandete Züge" },
  "dashboard.publish": { en: "Publish Request", de: "Anfrage veröffentlichen" },
  "dashboard.total": { en: "Total Active", de: "Aktiv gesamt" },
  "dashboard.search": { en: "Search trains...", de: "Züge suchen..." },
  "dashboard.noTrains": { en: "No trains found", de: "Keine Züge gefunden" },
  "dashboard.clearFilters": { en: "Clear Filters", de: "Filter zurücksetzen" },
  "dashboard.details": { en: "{train} — Details", de: "{train} — Details" },
  "dashboard.location": { en: "Location", de: "Standort" },
  "dashboard.locomotive": { en: "Locomotive", de: "Lokomotive" },
  "dashboard.destination": { en: "Destination", de: "Ziel" },
  "dashboard.weight": { en: "Weight", de: "Gewicht" },
  "dashboard.wagons": { en: "Wagons", de: "Wagen" },
  "dashboard.incomingBids": { en: "Incoming bids ({count})", de: "Eingehende Gebote ({count})" },
  "dashboard.eta": { en: "ETA: {eta}", de: "ETA: {eta}" },
  "dashboard.viewBids": { en: "View All Bids", de: "Alle Gebote anzeigen" },
  "dashboard.placeBid": { en: "Place Takeover Bid", de: "Übernahmegebot abgeben" },
  "dashboard.requestService": { en: "Request Service", de: "Dienst anfordern" },
  "wtu.title": { en: "Technical Service Marketplace", de: "Marktplatz für technische Dienste" },
  "wtu.description": { en: "WTU inspections, brake tests, and minor repairs within your operational radius", de: "WTU-Prüfungen, Bremsproben und kleinere Reparaturen innerhalb Ihres Betriebsradius" },
  "wtu.base": { en: "Service base: Hamburg-Altona — {count} active requests in range", de: "Servicebasis: Hamburg-Altona — {count} aktive Anfragen im Radius" },
  "wtu.baseMarker": { en: "Hamburg-Altona base", de: "Basis Hamburg-Altona" },
  "wtu.inRange": { en: "In range", de: "Im Radius" },
  "wtu.outOfRange": { en: "Out of range", de: "Außerhalb des Radius" },
  "wtu.requests": { en: "Service Requests", de: "Serviceanfragen" },
  "wtu.offers": { en: "Service Offers ({count})", de: "Serviceangebote ({count})" },
  "wtu.accept": { en: "Accept Offer", de: "Angebot annehmen" },
  "wtu.acceptTitle": { en: "Dispatch this service provider?", de: "Diesen Dienstleister entsenden?" },
  "wtu.acceptAction": { en: "Accept & dispatch", de: "Annehmen und entsenden" },
  "wtu.submitSuccess": { en: "Offer submitted", de: "Angebot eingereicht" },
  "wtu.close": { en: "Close", de: "Schließen" },
  "wtu.discard": { en: "Discard", de: "Verwerfen" },
  "notifications.title": { en: "Notifications", de: "Benachrichtigungen" },
  "notifications.description": { en: "Operational updates requiring your attention.", de: "Betriebliche Aktualisierungen, die Ihre Aufmerksamkeit erfordern." },
  "notifications.new": { en: "{count} new", de: "{count} neu" },
  "notifications.markRead": { en: "Mark all read", de: "Alle als gelesen markieren" },
  "notifications.empty": { en: "You are all caught up.", de: "Sie sind auf dem neuesten Stand." },
  "notifications.newBid": { en: "New takeover bid", de: "Neues Übernahmegebot" },
  "notifications.lock": { en: "Reservation lock active", de: "Reservierungssperre aktiv" },
  "notifications.serviceOffer": { en: "Service offer received", de: "Serviceangebot eingegangen" },
  "notifications.newBidDetail": { en: "Railpool submitted an offer for DGS 49345.", de: "Railpool hat ein Angebot für DGS 49345 eingereicht." },
  "notifications.lockDetail": { en: "Your request is reserved for 08:42 remaining.", de: "Ihre Anfrage ist noch 08:42 reserviert." },
  "notifications.serviceDetail": { en: "WTU Level 4 inspector is available near Hamburg.", de: "Ein WTU-Prüfer der Stufe 4 ist nahe Hamburg verfügbar." },
  "time.twoMinutes": { en: "2 min ago", de: "vor 2 Min." },
  "time.eightMinutes": { en: "8 min ago", de: "vor 8 Min." },
  "time.twentySixMinutes": { en: "26 min ago", de: "vor 26 Min." },

  // ── Authentication additions ──
  "auth.2fa.verify": { en: "Verify Code", de: "Code bestätigen" },
  "auth.2fa.verifying": { en: "Verifying...", de: "Wird bestätigt..." },
  "auth.2fa.invalid": { en: "Invalid verification code. Please try again.", de: "Ungültiger Bestätigungscode. Bitte versuchen Sie es erneut." },
  "auth.2fa.expired": { en: "Your login session has expired. Please sign in again.", de: "Ihre Anmeldesitzung ist abgelaufen. Bitte melden Sie sich erneut an." },
  "auth.2fa.help": { en: "Didn't receive a code? Check your authenticator app or contact your administrator.", de: "Keinen Code erhalten? Prüfen Sie Ihre Authenticator-App oder wenden Sie sich an Ihre Administration." },
  "auth.login.showPassword": { en: "Show password", de: "Passwort anzeigen" },
  "auth.login.hidePassword": { en: "Hide password", de: "Passwort ausblenden" },
  "auth.login.signingIn": { en: "Signing in...", de: "Anmeldung läuft..." },
  "auth.login.demo": { en: "Demo accounts", de: "Demo-Konten" },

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

export type LabelKey = string;

/**
 * Get a label by key and locale
 */
export function t(key: LabelKey, locale: Locale = "en", values?: Record<string, string | number>): string {
  const entry = (labels as Record<string, { en: string; de: string }>)[key];
  const message = entry?.[locale] ?? entry?.en ?? key;
  return values ? message.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name] ?? `{${name}}`)) : message;
}

/**
 * Get all labels for a locale (useful for passing to client components)
 */
export function getLabels(locale: Locale = "en"): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(labels)) {
    result[key] = value[locale] ?? key;
  }
  return result;
}

export default labels;
