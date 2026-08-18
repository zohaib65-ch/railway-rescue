// ============================================================
// German Railway Operating Points & Freight Stations
// ============================================================

export interface Station {
  id: string;
  name: string;
  rl100: string; // DS100 / RL100 code
  region: "Nord" | "Süd" | "West" | "Ost";
  type: "Rbf" | "Gbf" | "Ubf" | "Hbf" | "Bf";
  lat: number;
  lng: number;
  x?: number; // legacy schematic coordinates
  y?: number;
}

export const STATIONS: Station[] = [
  // Nord
  { id: "am", name: "Maschen Rbf", rl100: "AM", region: "Nord", type: "Rbf", lat: 53.42066, lng: 10.0354, x: 53, y: 12 },
  { id: "hsr", name: "Seelze Rbf", rl100: "HSR", region: "Nord", type: "Rbf", lat: 52.38917, lng: 9.6105, x: 48, y: 28 },
  { id: "hb", name: "Bremen Hbf", rl100: "HB", region: "Nord", type: "Hbf", lat: 53.08353, lng: 8.814, x: 38, y: 18 },
  { id: "hh", name: "Hamburg Hbf", rl100: "AH", region: "Nord", type: "Hbf", lat: 53.553, lng: 10.006, x: 53, y: 12 },
  { id: "hl", name: "Lübeck Hbf", rl100: "AL", region: "Nord", type: "Hbf", lat: 53.867, lng: 10.67, x: 60, y: 8 },
  { id: "r", name: "Rostock Hbf", rl100: "WR", region: "Nord", type: "Hbf", lat: 54.078, lng: 12.131, x: 65, y: 5 },

  // Ost
  { id: "bse", name: "Seddin Rbf", rl100: "BSE", region: "Ost", type: "Rbf", lat: 52.29164, lng: 12.98497, x: 70, y: 26 },
  { id: "lhg", name: "Halle (Saale) Gbf", rl100: "LHG", region: "Ost", type: "Gbf", lat: 51.48072, lng: 11.98647, x: 66, y: 38 },
  { id: "b", name: "Berlin Hbf", rl100: "BL", region: "Ost", type: "Hbf", lat: 52.52586, lng: 13.36883, x: 73, y: 24 },
  { id: "l", name: "Leipzig Hbf", rl100: "LL", region: "Ost", type: "Hbf", lat: 51.345, lng: 12.382, x: 68, y: 40 },
  { id: "dd", name: "Dresden Hbf", rl100: "DDA", region: "Ost", type: "Hbf", lat: 51.040, lng: 13.732, x: 78, y: 42 },

  // West
  { id: "kkan", name: "Köln-Kalk Nord", rl100: "KKAN", region: "West", type: "Rbf", lat: 50.94125, lng: 7.01433, x: 29, y: 42 },
  { id: "edrh", name: "Duisburg-Ruhrort Hafen", rl100: "EDRH", region: "West", type: "Gbf", lat: 51.46161, lng: 6.79974, x: 27, y: 36 },
  { id: "kg", name: "Gremberg Rbf", rl100: "KG", region: "West", type: "Rbf", lat: 50.90008, lng: 7.04626, x: 30, y: 44 },
  { id: "do", name: "Dortmund Rbf", rl100: "EDO", region: "West", type: "Rbf", lat: 51.528, lng: 7.439, x: 34, y: 34 },
  { id: "k", name: "Köln Hbf", rl100: "KK", region: "West", type: "Hbf", lat: 50.943, lng: 6.958, x: 28, y: 42 },

  // Süd
  { id: "nnr", name: "Nürnberg Rbf", rl100: "NNR", region: "Süd", type: "Rbf", lat: 49.41548, lng: 11.0816, x: 52, y: 58 },
  { id: "rmr", name: "Mannheim Rbf", rl100: "RMR", region: "Süd", type: "Rbf", lat: 49.45094, lng: 8.53725, x: 34, y: 56 },
  { id: "tk", name: "Kornwestheim Rbf", rl100: "TK", region: "Süd", type: "Rbf", lat: 48.8582, lng: 9.17341, x: 38, y: 66 },
  { id: "mlr", name: "München-Laim Rbf", rl100: "MLR", region: "Süd", type: "Rbf", lat: 48.1461, lng: 11.49381, x: 54, y: 78 },
  { id: "f", name: "Frankfurt (Main) Hbf", rl100: "FF", region: "Süd", type: "Hbf", lat: 50.1068, lng: 8.66302, x: 38, y: 52 },
  { id: "s", name: "Stuttgart Hbf", rl100: "TS", region: "Süd", type: "Hbf", lat: 48.784, lng: 9.181, x: 38, y: 66 },
  { id: "m", name: "München Hbf", rl100: "MH", region: "Süd", type: "Hbf", lat: 48.14163, lng: 11.53997, x: 55, y: 78 },
];

export interface Connection {
  from: string;
  to: string;
}

export const CONNECTIONS: Connection[] = [
  { from: "am", to: "hsr" },
  { from: "hsr", to: "f" },
  { from: "f", to: "rmr" },
  { from: "rmr", to: "tk" },
  { from: "tk", to: "mlr" },
  { from: "am", to: "bse" },
  { from: "bse", to: "lhg" },
  { from: "lhg", to: "nnr" },
  { from: "nnr", to: "mlr" },
  { from: "edrh", to: "kkan" },
  { from: "kkan", to: "kg" },
  { from: "kg", to: "f" },
  { from: "hsr", to: "edrh" },
  { from: "hsr", to: "bse" },
];

export function getStation(id: string): Station | undefined {
  return STATIONS.find((s) => s.id === id);
}

export function getStationsByRegion(region: string): Station[] {
  return STATIONS.filter((s) => s.region === region);
}
