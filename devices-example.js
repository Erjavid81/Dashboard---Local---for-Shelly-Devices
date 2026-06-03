/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║         SHELLY DASHBOARD — CONFIGURAZIONE DEVICE         ║
 * ║  Aggiungi qui tutti i tuoi dispositivi Shelly con il     ║
 * ║  loro indirizzo IP fisso e un nome personalizzato.       ║
 * ╚══════════════════════════════════════════════════════════╝
 *
 * ISTRUZIONI:
 * 1. Assegna un IP fisso a ogni Shelly (dal router o dall'app Shelly)
 * 2. Aggiungi il device nell'array SHELLY_DEVICES qui sotto
 * 3. Salva il file e ricarica la dashboard
 *
 * CATEGORIE DISPONIBILI:
 *   "tapparelle"     → Tapparelle e tende
 *   "energia"        → Monitoraggio consumi
 *   "illuminazione"  → Luci e dimmer
 *   "riscaldamento"  → Termostati e valvole
 *   "sicurezza"      → Sensori e allarmi
 *   "prese"          → Prese smart
 *   "altro"          → Dispositivi generici
 */

const SHELLY_DEVICES = [
  // ── ESEMPI PRE-CONFIGURATI (sostituisci con i tuoi dati) ──────────────────

  {
    id: "shelly-01",
    name: "Tapparella Soggiorno",
    model: "Shelly 2PM",
    category: "tapparelle",
    ip: "192.168.1.101",
    room: "Soggiorno",
    image: "images/shelly-2pm.png",   // sostituisci con il tuo file in images/
    color: "#F97316",                  // colore badge personalizzato (opzionale)
    notes: ""
  },
  {
    id: "shelly-02",
    name: "Tapparella Camera",
    model: "Shelly 2PM Pro",
    category: "tapparelle",
    ip: "192.168.1.102",
    room: "Camera da letto",
    image: "images/shelly-2pm-pro.png",
    color: "#F97316",
    notes: ""
  },
  {
    id: "shelly-03",
    name: "Contatore Generale",
    model: "Shelly 3EM",
    category: "energia",
    ip: "192.168.1.110",
    room: "Quadro elettrico",
    image: "images/shelly-3em.png",
    color: "#22C55E",
    notes: "Monitoraggio consumi totali casa"
  },
  {
    id: "shelly-04",
    name: "Lavatrice",
    model: "Shelly PM Mini Gen3",
    category: "energia",
    ip: "192.168.1.111",
    room: "Lavanderia",
    image: "images/shelly-pm-mini.png",
    color: "#22C55E",
    notes: ""
  },
  {
    id: "shelly-05",
    name: "Luce Cucina",
    model: "Shelly Dimmer 2",
    category: "illuminazione",
    ip: "192.168.1.120",
    room: "Cucina",
    image: "images/shelly-dimmer2.png",
    color: "#FACC15",
    notes: ""
  },
  {
    id: "shelly-06",
    name: "Striscia LED Salotto",
    model: "Shelly RGBW2",
    category: "illuminazione",
    ip: "192.168.1.121",
    room: "Salotto",
    image: "images/shelly-rgbw2.png",
    color: "#FACC15",
    notes: ""
  },
  {
    id: "shelly-07",
    name: "Caldaia",
    model: "Shelly 1",
    category: "riscaldamento",
    ip: "192.168.1.130",
    room: "Locale tecnico",
    image: "images/shelly-1.png",
    color: "#EF4444",
    notes: "Controllo accensione caldaia"
  },
  {
    id: "shelly-08",
    name: "Presa Garage",
    model: "Shelly Plug S",
    category: "prese",
    ip: "192.168.1.140",
    room: "Garage",
    image: "images/shelly-plug-s.png",
    color: "#8B5CF6",
    notes: ""
  },
  {
    id: "shelly-09",
    name: "Porta Garage",
    model: "Shelly 1 Mini Gen3",
    category: "sicurezza",
    ip: "192.168.1.150",
    room: "Garage",
    image: "images/shelly-1-mini.png",
    color: "#06B6D4",
    notes: "Apri/chiudi serranda"
  },
  {
    id: "shelly-10",
    name: "Sensore Finestra",
    model: "Shelly Door/Window 2",
    category: "sicurezza",
    ip: "192.168.1.151",
    room: "Ingresso",
    image: "images/shelly-dw2.png",
    color: "#06B6D4",
    notes: ""
  },
  {
    id: "shelly-11",
    name: "Interruttore Esterno",
    model: "Shelly 4PM",
    category: "illuminazione",
    ip: "192.168.1.122",
    room: "Esterno",
    image: "images/shelly-4pm.png",
    color: "#FACC15",
    notes: "Luci giardino e cancello"
  },
  {
    id: "shelly-12",
    name: "Termostato Ufficio",
    model: "Shelly TRV",
    category: "riscaldamento",
    ip: "192.168.1.131",
    room: "Ufficio",
    image: "images/shelly-trv.png",
    color: "#EF4444",
    notes: ""
  },
];

// ── CATEGORIE: label e icona mostrate in dashboard ────────────────────────────
const CATEGORIES = {
  tapparelle:    { label: "Tapparelle",      icon: "⬆️", emoji: "🪟" },
  energia:       { label: "Energia",          icon: "⚡", emoji: "📊" },
  illuminazione: { label: "Illuminazione",    icon: "💡", emoji: "💡" },
  riscaldamento: { label: "Riscaldamento",    icon: "🔥", emoji: "🌡️" },
  sicurezza:     { label: "Sicurezza",        icon: "🔒", emoji: "🛡️" },
  prese:         { label: "Prese Smart",      icon: "🔌", emoji: "🔌" },
  altro:         { label: "Altro",            icon: "⚙️", emoji: "⚙️" },
};

// ── MODELLI SHELLY SUPPORTATI (usato nel form di aggiunta) ────────────────────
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
  // Accessori
  "Shelly i4", "Shelly i4 DC", "Shelly Wall Display",
  "Shelly Motion", "Shelly Uni",
];
