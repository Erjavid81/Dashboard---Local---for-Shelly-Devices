/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║         SHELLY DASHBOARD — DEVICE CONFIGURATION          ║
 * ║  Add here all your Shelly devices with their             ║
 * ║  static IP address and a custom name.                    ║
 * ╚══════════════════════════════════════════════════════════╝
 *
 * INSTRUCTIONS:
 * 1. Assign a static IP to each Shelly (from router or Shelly app)
 * 2. Add the device in the SHELLY_DEVICES array below
 * 3. Save the file and reload the dashboard
 *
 * AVAILABLE CATEGORIES:
 *   "tapparelle"     → Rollers and blinds
 *   "energia"        → Energy monitoring
 *   "illuminazione"  → Lights and dimmers
 *   "riscaldamento"  → Thermostats and valves
 *   "sicurezza"      → Sensors and alarms
 *   "prese"          → Smart plugs
 *   "altro"          → Generic devices
 */

const SHELLY_DEVICES = [
  // ── ADD YOUR DEVICES HERE ─────────────────────────────────────────────────────
  // You can use the "Add Device" page to easily generate the code to paste here.
  
];

// ── CATEGORIES: label and icon shown in dashboard ────────────────────────────
const CATEGORIES = {
  tapparelle:    { label: "Tapparelle",      icon: "⬆️", emoji: "🪟" },
  energia:       { label: "Energia",          icon: "⚡", emoji: "📊" },
  illuminazione: { label: "Illuminazione",    icon: "💡", emoji: "💡" },
  riscaldamento: { label: "Riscaldamento",    icon: "🔥", emoji: "🌡️" },
  sicurezza:     { label: "Sicurezza",        icon: "🔒", emoji: "🛡️" },
  prese:         { label: "Prese Smart",      icon: "🔌", emoji: "🔌" },
  altro:         { label: "Altro",            icon: "⚙️", emoji: "⚙️" },
};

// ── SUPPORTED SHELLY MODELS (used in the add device form) ────────────────────
const SHELLY_MODELS = [
  // Gen 1
  "Shelly 1", "Shelly 1L", "Shelly 1PM", "Shelly 2", "Shelly 2.5",
  "Shelly 2PM", "Shelly 4PM", "Shelly Dimmer 2", "Shelly RGBW2",
  "Shelly Plug", "Shelly Plug S", "Shelly EM", "Shelly 3EM",
  "Shelly Flood", "Shelly Door/Window 2", "Shelly Motion 2",
  "Shelly Gas", "Shelly Smoke", "Shelly TRV", "Shelly Vintage",
  "Shelly Duo", "Shelly Bulb",
  // Gen 2 / Gen 3
  "Shelly Plus 1", "Shelly Plus 1PM", "Shelly Plus 2PM",
  "Shelly Plus 4PM", "Shelly Plus Plug S", "Shelly Plus Plug IT",
  "Shelly Plus Dimmer 10V PM", "Shelly Plus RGBW PM",
  "Shelly Plus HT", "Shelly Plus Smoke", "Shelly Plus Wall Dimmer",
  "Shelly Plus Uni", "Shelly Plus 0-10V Dimmer",
  "Shelly Pro 1", "Shelly Pro 1PM", "Shelly Pro 2", "Shelly Pro 2PM",
  "Shelly Pro 3", "Shelly Pro 4PM", "Shelly Pro Dimmer 2PM",
  "Shelly Pro EM", "Shelly Pro 3EM",
  "Shelly 1 Mini Gen3", "Shelly 1PM Mini Gen3", "Shelly PM Mini Gen3",
  "Shelly 2PM Gen3", "Shelly 2PM Pro", "Shelly Plus 2PM Pro",
  // Accessories
  "Shelly i4", "Shelly i4 DC", "Shelly Wall Display",
  "Shelly Motion", "Shelly Uni",
];
