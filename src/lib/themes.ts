export type ThemeId =
  | "stadium-thunder"
  | "street-league"
  | "sports-broadcast"
  | "varsity-heritage"
  | "velocity"
  | "mascot-nation"
  | "athletic-editorial"
  | "neon-arena"
  | "championship-culture"
  | "pro-athletics";

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
}

export interface ThemeColorPreset extends ThemeColors {
  id: string;
  name: string;
}

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  description: string;
  headingFont: string;
  bodyFont: string;
  defaultColors: ThemeColors;
  colorPresets: ThemeColorPreset[];
}

export const THEMES: ThemeDefinition[] = [
  {
    id: "stadium-thunder",
    name: "01 · Stadium Thunder",
    description: "Dramatic stadium-lit mascot hero, condensed athletic type, and angular graphics.",
    headingFont: "var(--font-bebas), Impact, sans-serif",
    bodyFont: "var(--font-jakarta), sans-serif",
    defaultColors: { primary: "#0f4c36", secondary: "#071a12", accent: "#f4b932", background: "#f4f5f2", surface: "#ffffff", text: "#0e1713" },
    colorPresets: [
      { id: "thunder-forest", name: "Forest & Gold", primary: "#0f4c36", secondary: "#071a12", accent: "#f4b932", background: "#f4f5f2", surface: "#ffffff", text: "#0e1713" },
      { id: "thunder-burgundy", name: "Burgundy & Gold", primary: "#7a263a", secondary: "#101828", accent: "#e5b53d", background: "#f6f5f0", surface: "#ffffff", text: "#131c26" },
      { id: "thunder-navy", name: "Midnight & Volt", primary: "#102a4c", secondary: "#061121", accent: "#eab308", background: "#f3f6fa", surface: "#ffffff", text: "#0f172a" },
      { id: "thunder-crimson", name: "Crimson & Steel", primary: "#b91c1c", secondary: "#111318", accent: "#facc15", background: "#f7f5f5", surface: "#ffffff", text: "#111318" },
      { id: "thunder-royal", name: "Royal & Silver", primary: "#1d4ed8", secondary: "#091536", accent: "#38bdf8", background: "#f3f6fc", surface: "#ffffff", text: "#0f172a" },
    ],
  },
  {
    id: "street-league",
    name: "02 · Street League",
    description: "Urban streetwear energy, oversized Syne display type, halftone dots, and sticker tags.",
    headingFont: "var(--font-syne), sans-serif",
    bodyFont: "var(--font-space), sans-serif",
    defaultColors: { primary: "#e11d48", secondary: "#111115", accent: "#facc15", background: "#f4f4ee", surface: "#ffffff", text: "#111115" },
    colorPresets: [
      { id: "street-rose", name: "Crimson & Volt", primary: "#e11d48", secondary: "#111115", accent: "#facc15", background: "#f4f4ee", surface: "#ffffff", text: "#111115" },
      { id: "street-cobalt", name: "Cobalt & Lime", primary: "#2563eb", secondary: "#0f172a", accent: "#a3e635", background: "#f2f5fb", surface: "#ffffff", text: "#0f172a" },
      { id: "street-blaze", name: "Blaze & Ink", primary: "#ea580c", secondary: "#18181b", accent: "#38bdf8", background: "#faf7f2", surface: "#ffffff", text: "#18181b" },
      { id: "street-acid", name: "Acid & Carbon", primary: "#18181b", secondary: "#09090b", accent: "#bef264", background: "#f4f4f5", surface: "#ffffff", text: "#09090b" },
      { id: "street-violet", name: "Violet & Mint", primary: "#7c3aed", secondary: "#13111c", accent: "#34d399", background: "#f6f5fa", surface: "#ffffff", text: "#13111c" },
    ],
  },
  {
    id: "sports-broadcast",
    name: "03 · Sports Broadcast",
    description: "Dedicated sports TV network aesthetic with live chyron ticker and broadcast desk.",
    headingFont: "var(--font-oswald), Impact, sans-serif",
    bodyFont: "var(--font-jakarta), sans-serif",
    defaultColors: { primary: "#1d4ed8", secondary: "#090e1a", accent: "#ef4444", background: "#f1f4f9", surface: "#ffffff", text: "#0f172a" },
    colorPresets: [
      { id: "bcast-network", name: "Network Blue & Red", primary: "#1d4ed8", secondary: "#090e1a", accent: "#ef4444", background: "#f1f4f9", surface: "#ffffff", text: "#0f172a" },
      { id: "bcast-gold", name: "Prime Gold & Dark", primary: "#b91c1c", secondary: "#0c0f17", accent: "#facc15", background: "#f5f5f7", surface: "#ffffff", text: "#111827" },
      { id: "bcast-emerald", name: "Pitch Green & Amber", primary: "#047857", secondary: "#071410", accent: "#f59e0b", background: "#f2f7f5", surface: "#ffffff", text: "#0b1914" },
      { id: "bcast-purple", name: "Studio Purple & Cyan", primary: "#6d28d9", secondary: "#0f0a1e", accent: "#22d3ee", background: "#f4f2fa", surface: "#ffffff", text: "#120c24" },
      { id: "bcast-slate", name: "Slate & Blaze", primary: "#334155", secondary: "#0b1120", accent: "#f97316", background: "#f3f5f8", surface: "#ffffff", text: "#0f172a" },
    ],
  },
  {
    id: "varsity-heritage",
    name: "04 · Varsity Heritage",
    description: "Collegiate athletic tradition with pennant graphics, varsity stripes, and classic ledger.",
    headingFont: "var(--font-oswald), Georgia, serif",
    bodyFont: "var(--font-merriweather), Georgia, serif",
    defaultColors: { primary: "#7f1d1d", secondary: "#1a120b", accent: "#d97706", background: "#f7f2e8", surface: "#fffdf8", text: "#1a120b" },
    colorPresets: [
      { id: "var-crimson", name: "Crimson & Brass", primary: "#7f1d1d", secondary: "#1a120b", accent: "#d97706", background: "#f7f2e8", surface: "#fffdf8", text: "#1a120b" },
      { id: "var-oxford", name: "Oxford & Gold", primary: "#14274e", secondary: "#0a1429", accent: "#e5b53d", background: "#f4f2ec", surface: "#fffdf9", text: "#141c2b" },
      { id: "var-ivy", name: "Ivy & Copper", primary: "#14532d", secondary: "#081c10", accent: "#ea580c", background: "#f2f5f1", surface: "#fcfdfb", text: "#0f1f14" },
      { id: "var-navy", name: "Navy & Scarlet", primary: "#1e3a8a", secondary: "#0b1530", accent: "#dc2626", background: "#f5f4f0", surface: "#ffffff", text: "#111827" },
      { id: "var-black", name: "Obsidian & Gold", primary: "#27272a", secondary: "#09090b", accent: "#eab308", background: "#f5f4f0", surface: "#ffffff", text: "#18181b" },
    ],
  },
  {
    id: "velocity",
    name: "05 · Velocity",
    description: "Fast, slanted racing typography, speed-line graphics, and diagonal image masks.",
    headingFont: "var(--font-teko), Impact, sans-serif",
    bodyFont: "var(--font-space), sans-serif",
    defaultColors: { primary: "#ea580c", secondary: "#0c1220", accent: "#38bdf8", background: "#f2f4f8", surface: "#ffffff", text: "#0c1220" },
    colorPresets: [
      { id: "vel-turbo", name: "Turbo Orange & Sky", primary: "#ea580c", secondary: "#0c1220", accent: "#38bdf8", background: "#f2f4f8", surface: "#ffffff", text: "#0c1220" },
      { id: "vel-nitro", name: "Nitro Red & Volt", primary: "#dc2626", secondary: "#090b10", accent: "#a3e635", background: "#f5f5f7", surface: "#ffffff", text: "#090b10" },
      { id: "vel-hyper", name: "Hyper Blue & Gold", primary: "#2563eb", secondary: "#080f24", accent: "#facc15", background: "#f1f5fc", surface: "#ffffff", text: "#080f24" },
      { id: "vel-apex", name: "Apex Teal & Rose", primary: "#0d9488", secondary: "#0a161c", accent: "#f43f5e", background: "#f2f8f8", surface: "#ffffff", text: "#0a161c" },
      { id: "vel-carbon", name: "Carbon & Amber", primary: "#18181b", secondary: "#050507", accent: "#f59e0b", background: "#f4f4f6", surface: "#ffffff", text: "#18181b" },
    ],
  },
  {
    id: "mascot-nation",
    name: "06 · Mascot Nation",
    description: "Oversized Anton mascot branding, radial spirit bursts, and high-energy pride.",
    headingFont: "var(--font-anton), Impact, sans-serif",
    bodyFont: "var(--font-jakarta), sans-serif",
    defaultColors: { primary: "#6d28d9", secondary: "#140926", accent: "#facc15", background: "#f5f3fa", surface: "#ffffff", text: "#140926" },
    colorPresets: [
      { id: "mn-purple", name: "Purple & Gold", primary: "#6d28d9", secondary: "#140926", accent: "#facc15", background: "#f5f3fa", surface: "#ffffff", text: "#140926" },
      { id: "mn-crimson", name: "Crimson & Gold", primary: "#be123c", secondary: "#1c0810", accent: "#fde047", background: "#faf2f4", surface: "#ffffff", text: "#1c0810" },
      { id: "mn-emerald", name: "Emerald & White", primary: "#059669", secondary: "#062118", accent: "#fbbf24", background: "#f0faf5", surface: "#ffffff", text: "#062118" },
      { id: "mn-cobalt", name: "Cobalt & Orange", primary: "#1d4ed8", secondary: "#0a1738", accent: "#f97316", background: "#f2f6fc", surface: "#ffffff", text: "#0a1738" },
      { id: "mn-obsidian", name: "Black & Crimson", primary: "#dc2626", secondary: "#09090b", accent: "#f59e0b", background: "#f4f4f6", surface: "#ffffff", text: "#09090b" },
    ],
  },
  {
    id: "athletic-editorial",
    name: "07 · Athletic Editorial",
    description: "Sports magazine broadsheet with asymmetric feature spreads and bold headline hierarchy.",
    headingFont: "var(--font-playfair), Georgia, serif",
    bodyFont: "var(--font-jakarta), sans-serif",
    defaultColors: { primary: "#0f3d6e", secondary: "#081e36", accent: "#e11d48", background: "#f8f7f4", surface: "#ffffff", text: "#0f172a" },
    colorPresets: [
      { id: "ed-navy", name: "Navy & Crimson", primary: "#0f3d6e", secondary: "#081e36", accent: "#e11d48", background: "#f8f7f4", surface: "#ffffff", text: "#0f172a" },
      { id: "ed-burgundy", name: "Burgundy & Gold", primary: "#881337", secondary: "#1f0810", accent: "#d97706", background: "#faf6f0", surface: "#fffdf9", text: "#1c1917" },
      { id: "ed-forest", name: "Forest & Gold", primary: "#14532d", secondary: "#071f10", accent: "#eab308", background: "#f4f7f4", surface: "#ffffff", text: "#111c14" },
      { id: "ed-ink", name: "Ink & Blaze", primary: "#1e293b", secondary: "#090d16", accent: "#ea580c", background: "#f6f7f9", surface: "#ffffff", text: "#0f172a" },
      { id: "ed-plum", name: "Plum & Amber", primary: "#581c87", secondary: "#1b082b", accent: "#f59e0b", background: "#f8f5fb", surface: "#ffffff", text: "#1b082b" },
    ],
  },
  {
    id: "neon-arena",
    name: "08 · Neon Arena",
    description: "Dark high-contrast digital arena with controlled luminous accents and Chakra Petch type.",
    headingFont: "var(--font-chakra), sans-serif",
    bodyFont: "var(--font-space), sans-serif",
    defaultColors: { primary: "#06b6d4", secondary: "#070b14", accent: "#facc15", background: "#0b1120", surface: "#131c31", text: "#f1f5f9" },
    colorPresets: [
      { id: "neon-cyan", name: "Cyan & Volt", primary: "#06b6d4", secondary: "#070b14", accent: "#facc15", background: "#0b1120", surface: "#131c31", text: "#f1f5f9" },
      { id: "neon-crimson", name: "Crimson & Gold", primary: "#f43f5e", secondary: "#09090b", accent: "#fde047", background: "#111116", surface: "#1a1a24", text: "#fafafa" },
      { id: "neon-emerald", name: "Emerald & Ice", primary: "#10b981", secondary: "#040d0a", accent: "#38bdf8", background: "#081410", surface: "#0f241d", text: "#ecfdf5" },
      { id: "neon-violet", name: "Violet & Amber", primary: "#8b5cf6", secondary: "#0b0714", accent: "#fbbf24", background: "#120d21", surface: "#1c1533", text: "#f5f3ff" },
      { id: "neon-orange", name: "Blaze & Steel", primary: "#f97316", secondary: "#090a0f", accent: "#22d3ee", background: "#0f1016", surface: "#181b24", text: "#f8fafc" },
    ],
  },
  {
    id: "championship-culture",
    name: "09 · Championship Culture",
    description: "Trophy-gold achievement banners, Archivo Black headlines, and alternating spotlight bands.",
    headingFont: "var(--font-archivo), Impact, sans-serif",
    bodyFont: "var(--font-jakarta), sans-serif",
    defaultColors: { primary: "#b91c1c", secondary: "#111827", accent: "#fbbf24", background: "#f7f7f9", surface: "#ffffff", text: "#111827" },
    colorPresets: [
      { id: "cc-red", name: "Champion Red & Gold", primary: "#b91c1c", secondary: "#111827", accent: "#fbbf24", background: "#f7f7f9", surface: "#ffffff", text: "#111827" },
      { id: "cc-navy", name: "Champion Navy & Gold", primary: "#1e3a8a", secondary: "#091124", accent: "#f59e0b", background: "#f4f6fb", surface: "#ffffff", text: "#0f172a" },
      { id: "cc-green", name: "Champion Green & Volt", primary: "#15803d", secondary: "#052010", accent: "#fde047", background: "#f3faf5", surface: "#ffffff", text: "#0f172a" },
      { id: "cc-gold", name: "Obsidian & Trophy Gold", primary: "#ca8a04", secondary: "#111114", accent: "#ef4444", background: "#f8f7f3", surface: "#ffffff", text: "#18181b" },
      { id: "cc-purple", name: "Royal Purple & Gold", primary: "#6d28d9", secondary: "#130826", accent: "#facc15", background: "#f6f4fa", surface: "#ffffff", text: "#130826" },
    ],
  },
  {
    id: "pro-athletics",
    name: "10 · Pro Athletics",
    description: "Flagship pro-franchise architecture with Barlow Condensed type, countdown desk & fan toggle.",
    headingFont: "var(--font-barlow), Impact, sans-serif",
    bodyFont: "var(--font-jakarta), sans-serif",
    defaultColors: { primary: "#0f172a", secondary: "#020617", accent: "#f97316", background: "#f3f5f8", surface: "#ffffff", text: "#0f172a" },
    colorPresets: [
      { id: "pro-orange", name: "Obsidian & Blaze", primary: "#0f172a", secondary: "#020617", accent: "#f97316", background: "#f3f5f8", surface: "#ffffff", text: "#0f172a" },
      { id: "pro-crimson", name: "Franchise Crimson", primary: "#991b1b", secondary: "#0f0808", accent: "#fbbf24", background: "#f8f5f5", surface: "#ffffff", text: "#111827" },
      { id: "pro-cobalt", name: "Franchise Cobalt", primary: "#1e40af", secondary: "#08122e", accent: "#38bdf8", background: "#f2f6fc", surface: "#ffffff", text: "#0f172a" },
      { id: "pro-emerald", name: "Franchise Emerald", primary: "#065f46", secondary: "#041c15", accent: "#a3e635", background: "#f2f8f5", surface: "#ffffff", text: "#062118" },
      { id: "pro-gold", name: "Stealth & Gold", primary: "#18181b", secondary: "#09090b", accent: "#eab308", background: "#f4f4f5", surface: "#ffffff", text: "#18181b" },
    ],
  },
];

export function getThemeById(id: string | undefined | null): ThemeDefinition {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}

export function isDarkColor(hex: string): boolean {
  const value = hex.replace("#", "");
  if (value.length !== 3 && value.length !== 6) return false;
  const channels =
    value.length === 3
      ? value.split("").map((c) => parseInt(c + c, 16))
      : [0, 2, 4].map((o) => parseInt(value.slice(o, o + 2), 16));
  const luminance = channels[0] * 0.299 + channels[1] * 0.587 + channels[2] * 0.114;
  return luminance < 135;
}
