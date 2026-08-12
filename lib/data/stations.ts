// ============================================================
// German Railway Stations — Major hubs for schematic map
// ============================================================

export interface Station {
  id: string;
  name: string;
  rl100: string;
  region: "Nord" | "Süd" | "West" | "Ost";
  x: number; // Schematic X position (0-100)
  y: number; // Schematic Y position (0-100)
}

export const STATIONS: Station[] = [
  // Nord
  { id: "hh", name: "Hamburg Hbf", rl100: "AH", region: "Nord", x: 53, y: 12 },
  { id: "hb", name: "Bremen Hbf", rl100: "HB", region: "Nord", x: 38, y: 18 },
  { id: "h", name: "Hannover Hbf", rl100: "HH", region: "Nord", x: 48, y: 28 },
  { id: "hl", name: "Lübeck Hbf", rl100: "AL", region: "Nord", x: 60, y: 8 },

  // Ost
  { id: "b", name: "Berlin Hbf", rl100: "BLS", region: "Ost", x: 73, y: 24 },
  { id: "l", name: "Leipzig Hbf", rl100: "LL", region: "Ost", x: 68, y: 40 },
  { id: "dd", name: "Dresden Hbf", rl100: "DDA", region: "Ost", x: 78, y: 42 },
  { id: "r", name: "Rostock Hbf", rl100: "WR", region: "Nord", x: 65, y: 5 },

  // West
  { id: "k", name: "Köln Hbf", rl100: "KK", region: "West", x: 28, y: 42 },
  { id: "d", name: "Düsseldorf Hbf", rl100: "KD", region: "West", x: 26, y: 36 },
  { id: "do", name: "Dortmund Hbf", rl100: "EDO", region: "West", x: 34, y: 34 },
  { id: "e", name: "Essen Hbf", rl100: "EE", region: "West", x: 30, y: 34 },

  // Süd
  { id: "f", name: "Frankfurt (Main) Hbf", rl100: "FF", region: "Süd", x: 38, y: 52 },
  { id: "s", name: "Stuttgart Hbf", rl100: "TS", region: "Süd", x: 38, y: 66 },
  { id: "m", name: "München Hbf", rl100: "MH", region: "Süd", x: 55, y: 78 },
  { id: "n", name: "Nürnberg Hbf", rl100: "NN", region: "Süd", x: 52, y: 58 },
  { id: "ka", name: "Karlsruhe Hbf", rl100: "RK", region: "Süd", x: 32, y: 62 },
  { id: "ma", name: "Mannheim Hbf", rl100: "RM", region: "Süd", x: 34, y: 56 },
  { id: "a", name: "Augsburg Hbf", rl100: "MA", region: "Süd", x: 48, y: 72 },
  { id: "wue", name: "Würzburg Hbf", rl100: "NWH", region: "Süd", x: 46, y: 52 },
];

// Connections between stations for the schematic network
export interface Connection {
  from: string;
  to: string;
}

export const CONNECTIONS: Connection[] = [
  // North-South spine
  { from: "hh", to: "h" },
  { from: "h", to: "f" },
  { from: "f", to: "ma" },
  { from: "ma", to: "ka" },
  { from: "ka", to: "s" },
  { from: "s", to: "a" },
  { from: "a", to: "m" },

  // East corridor
  { from: "hh", to: "b" },
  { from: "b", to: "l" },
  { from: "l", to: "dd" },
  { from: "l", to: "n" },
  { from: "n", to: "m" },

  // West corridor
  { from: "hb", to: "h" },
  { from: "hb", to: "do" },
  { from: "do", to: "e" },
  { from: "e", to: "d" },
  { from: "d", to: "k" },
  { from: "k", to: "f" },

  // Cross connections
  { from: "h", to: "do" },
  { from: "h", to: "b" },
  { from: "f", to: "wue" },
  { from: "wue", to: "n" },
  { from: "r", to: "b" },
  { from: "hl", to: "hh" },
];

/**
 * Get a station by ID
 */
export function getStation(id: string): Station | undefined {
  return STATIONS.find((s) => s.id === id);
}

/**
 * Get stations filtered by region
 */
export function getStationsByRegion(region: string): Station[] {
  return STATIONS.filter((s) => s.region === region);
}
