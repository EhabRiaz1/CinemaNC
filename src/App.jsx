import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  LayoutDashboard,
  MessageSquare,
  CalendarDays,
  Camera,
  Package,
  Send,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Film,
  Loader2,
  Upload,
  Database,
  ChevronRight,
  Eye,
  ShieldAlert,
  Clock,
  Sparkles,
  Building2,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Minus,
  Search,
  Settings,
  Bell,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";

/* ============================================================
   UNIVERSAL CINEMAS — AI OPERATIONS PLATFORM (MVP)
   Lahore (Emporium Mall) + Multan
   ============================================================ */

// ---------- THEME TOKENS ----------
const C = {
  bg: "#0E0B08",
  surface: "#15110D",
  surface2: "#1C1712",
  border: "#2A2018",
  borderSoft: "#221A14",
  text: "#F5EDE0",
  muted: "#9C8E7E",
  mutedDim: "#6B5F53",
  gold: "#E8B85F",
  goldDim: "#A6843E",
  red: "#C44536",
  redDim: "#7A2A21",
  green: "#7BA05B",
  blue: "#6B8FB5",
};

// ---------- MOCK DATA (will be replaced by Vista pipeline) ----------
const SCREENS = {
  lahore: [
    { id: "L1", num: 1, name: "Gold 1", type: "Gold", seats: 34, site: "lahore" },
    { id: "L2", num: 2, name: "Gold 2", type: "Gold", seats: 34, site: "lahore" },
    { id: "L3", num: 3, name: "Screen 3", type: "Regular", seats: 180, site: "lahore" },
    { id: "L4", num: 4, name: "Ultra 1", type: "Ultra", seats: 450, site: "lahore" },
    { id: "L5", num: 5, name: "Ultra 2", type: "Ultra", seats: 450, site: "lahore" },
    { id: "L6", num: 6, name: "Screen 6", type: "Regular", seats: 220, site: "lahore" },
    { id: "L7", num: 7, name: "Screen 7", type: "Regular", seats: 120, site: "lahore" },
    { id: "L8", num: 8, name: "Screen 8", type: "Regular", seats: 270, site: "lahore" },
    { id: "L9", num: 9, name: "Screen 9", type: "Regular", seats: 150, site: "lahore" },
    { id: "L10", num: 10, name: "Titanium 10", type: "Titanium", seats: 22, site: "lahore" },
    { id: "L11", num: 11, name: "Titanium 11", type: "Titanium", seats: 22, site: "lahore" },
  ],
  multan: [
    { id: "M1", num: 1, name: "Multan A", type: "Regular", seats: 300, site: "multan" },
    { id: "M2", num: 2, name: "Multan B", type: "Regular", seats: 300, site: "multan" },
  ],
};
const ALL_SCREENS = [...SCREENS.lahore, ...SCREENS.multan];

const TICKET_PRICES = {
  Regular: 1500,
  Gold: 3000,
  Titanium: 6000,
  Ultra: 2000,
};

const FILMS = [
  { title: "Avatar: Fire and Ash", runtime: 192, lang: "EN" },
  { title: "Sardaar Ji 4", runtime: 142, lang: "PA" },
  { title: "Mission: Impossible — Final Reckoning", runtime: 169, lang: "EN" },
  { title: "Pathaan 2", runtime: 156, lang: "HI" },
  { title: "Wonder of the Seas", runtime: 134, lang: "EN" },
  { title: "Lahore Diaries", runtime: 128, lang: "UR" },
  { title: "Deadpool: Legacy", runtime: 122, lang: "EN" },
  { title: "Jawan Returns", runtime: 161, lang: "HI" },
];

// Today's snapshot data
const todayKPIs = {
  revenue: 4_287_500,
  revenueDelta: 8.2,
  admits: 9_240,
  admitsDelta: -2.1,
  occupancy: 64.3,
  occupancyDelta: 4.6,
  alerts: 7,
  alertsDelta: 3,
};

const hourlyAdmits = [
  { h: "11AM", admits: 220 },
  { h: "12PM", admits: 480 },
  { h: "1PM", admits: 720 },
  { h: "2PM", admits: 980 },
  { h: "3PM", admits: 1120 },
  { h: "4PM", admits: 1280 },
  { h: "5PM", admits: 1340 },
  { h: "6PM", admits: 1480 },
  { h: "7PM", admits: 1390 },
  { h: "8PM", admits: 980 },
  { h: "9PM", admits: 560 },
  { h: "10PM", admits: 320 },
];

const revenueByType = [
  { type: "Ultra", revenue: 1_640_000, color: C.gold },
  { type: "Regular", revenue: 1_320_000, color: C.blue },
  { type: "Gold", revenue: 820_000, color: C.red },
  { type: "Titanium", revenue: 507_500, color: C.green },
];

const ALERTS = [
  {
    id: "A1",
    severity: "critical",
    type: "Hall Audit",
    title: "Variance flagged — Screen 7, 6PM show",
    body: "AI detected 142 admits. Vista reports 98 ticketed. 44-seat gap. Estimated PKR 66,000 unaccounted.",
    site: "Lahore",
    time: "32m ago",
  },
  {
    id: "A2",
    severity: "critical",
    type: "Hall Audit",
    title: "Variance flagged — Screen 3, 4PM show",
    body: "AI detected 156 admits. Vista reports 121 ticketed. 35-seat gap. Estimated PKR 52,500 unaccounted.",
    site: "Lahore",
    time: "1h ago",
  },
  {
    id: "A3",
    severity: "warning",
    type: "Inventory",
    title: "Popcorn (Large) shrinkage > 12%",
    body: "Theoretical: 412 units sold today. Actual depletion: 472. 60-unit gap at Lahore concession.",
    site: "Lahore",
    time: "2h ago",
  },
  {
    id: "A4",
    severity: "warning",
    type: "Schedule",
    title: "Suboptimal slot — Ultra 2",
    body: "10:30PM Pathaan 2 shows running at 18% occupancy avg over last 4 days. Recommend swap with Gold.",
    site: "Lahore",
    time: "3h ago",
  },
  {
    id: "A5",
    severity: "warning",
    type: "Hall Audit",
    title: "Variance flagged — Multan B, 5PM show",
    body: "AI detected 187 admits. Vista reports 164 ticketed. 23-seat gap. Estimated PKR 34,500 unaccounted.",
    site: "Multan",
    time: "3h ago",
  },
  {
    id: "A6",
    severity: "info",
    type: "Schedule",
    title: "Conflict — Ultra 1 cleaning window",
    body: "8:45PM show ends 11:34PM. 11:50PM show starts 16min later — below 25min cleaning SLA.",
    site: "Lahore",
    time: "4h ago",
  },
  {
    id: "A7",
    severity: "info",
    type: "Inventory",
    title: "Reorder — Pepsi syrup (Multan)",
    body: "Current stock: 8L. 7-day projected demand: 24L. Recommend reorder by EOD Wednesday.",
    site: "Multan",
    time: "5h ago",
  },
];

// Hall audit history — the headline anti-theft module
const HALL_AUDITS = [
  {
    id: "HA1",
    screen: "Screen 7",
    site: "Lahore",
    showtime: "6:00 PM",
    film: "Pathaan 2",
    detected: 142,
    ticketed: 98,
    variance: 44,
    revenueGap: 66_000,
    status: "flagged",
    confidence: 96,
  },
  {
    id: "HA2",
    screen: "Screen 3",
    site: "Lahore",
    showtime: "4:00 PM",
    film: "Sardaar Ji 4",
    detected: 156,
    ticketed: 121,
    variance: 35,
    revenueGap: 52_500,
    status: "flagged",
    confidence: 94,
  },
  {
    id: "HA3",
    screen: "Multan B",
    site: "Multan",
    showtime: "5:00 PM",
    film: "Avatar: Fire and Ash",
    detected: 187,
    ticketed: 164,
    variance: 23,
    revenueGap: 34_500,
    status: "flagged",
    confidence: 91,
  },
  {
    id: "HA4",
    screen: "Ultra 1",
    site: "Lahore",
    showtime: "7:30 PM",
    film: "Avatar: Fire and Ash",
    detected: 312,
    ticketed: 314,
    variance: -2,
    revenueGap: 0,
    status: "clean",
    confidence: 98,
  },
  {
    id: "HA5",
    screen: "Gold 1",
    site: "Lahore",
    showtime: "8:00 PM",
    film: "Mission: Impossible — Final Reckoning",
    detected: 28,
    ticketed: 28,
    variance: 0,
    revenueGap: 0,
    status: "clean",
    confidence: 99,
  },
  {
    id: "HA6",
    screen: "Screen 8",
    site: "Lahore",
    showtime: "3:00 PM",
    film: "Jawan Returns",
    detected: 198,
    ticketed: 195,
    variance: 3,
    revenueGap: 4_500,
    status: "minor",
    confidence: 93,
  },
  {
    id: "HA7",
    screen: "Titanium 10",
    site: "Lahore",
    showtime: "9:00 PM",
    film: "Mission: Impossible — Final Reckoning",
    detected: 18,
    ticketed: 18,
    variance: 0,
    revenueGap: 0,
    status: "clean",
    confidence: 99,
  },
  {
    id: "HA8",
    screen: "Screen 9",
    site: "Lahore",
    showtime: "5:30 PM",
    film: "Deadpool: Legacy",
    detected: 88,
    ticketed: 62,
    variance: 26,
    revenueGap: 39_000,
    status: "flagged",
    confidence: 95,
  },
];

// Inventory data
const INVENTORY = [
  { sku: "POP-LG", name: "Popcorn (Large)", site: "Lahore", stock: 240, par: 400, sold: 412, depleted: 472, variance: -60, varPct: -14.6, unit: "PKR 50/box", flagged: true },
  { sku: "POP-MD", name: "Popcorn (Medium)", site: "Lahore", stock: 180, par: 300, sold: 298, depleted: 309, variance: -11, varPct: -3.7, unit: "PKR 35/box", flagged: false },
  { sku: "PEP-22", name: "Pepsi 22oz", site: "Lahore", stock: 320, par: 500, sold: 287, depleted: 312, variance: -25, varPct: -8.7, unit: "PKR 45/cup", flagged: true },
  { sku: "PEP-32", name: "Pepsi 32oz", site: "Lahore", stock: 210, par: 350, sold: 198, depleted: 205, variance: -7, varPct: -3.5, unit: "PKR 60/cup", flagged: false },
  { sku: "NACHO", name: "Nachos & Cheese", site: "Lahore", stock: 88, par: 150, sold: 134, depleted: 156, variance: -22, varPct: -16.4, unit: "PKR 90/serving", flagged: true },
  { sku: "HOTDOG", name: "Hot Dog", site: "Lahore", stock: 64, par: 120, sold: 89, depleted: 91, variance: -2, varPct: -2.2, unit: "PKR 110", flagged: false },
  { sku: "CANDY", name: "Mixed Candy", site: "Lahore", stock: 142, par: 200, sold: 67, depleted: 71, variance: -4, varPct: -6.0, unit: "PKR 35/pack", flagged: false },
  { sku: "POP-LG", name: "Popcorn (Large)", site: "Multan", stock: 88, par: 200, sold: 156, depleted: 168, variance: -12, varPct: -7.7, unit: "PKR 50/box", flagged: false },
  { sku: "PEP-22", name: "Pepsi 22oz", site: "Multan", stock: 142, par: 250, sold: 189, depleted: 201, variance: -12, varPct: -6.3, unit: "PKR 45/cup", flagged: false },
  { sku: "SYRUP", name: "Pepsi Syrup", site: "Multan", stock: 8, par: 30, sold: 0, depleted: 14, variance: 0, varPct: 0, unit: "L", flagged: false, reorder: true },
];

// Schedule for today — sample
const SCHEDULE = [
  { screen: "Gold 1", site: "Lahore", shows: [
    { time: "12:00", film: "Mission: Impossible — Final Reckoning", end: "14:49" },
    { time: "16:00", film: "Pathaan 2", end: "18:36" },
    { time: "20:00", film: "Mission: Impossible — Final Reckoning", end: "22:49" },
  ]},
  { screen: "Gold 2", site: "Lahore", shows: [
    { time: "13:00", film: "Avatar: Fire and Ash", end: "16:12" },
    { time: "17:00", film: "Avatar: Fire and Ash", end: "20:12" },
    { time: "21:00", film: "Sardaar Ji 4", end: "23:22" },
  ]},
  { screen: "Screen 3", site: "Lahore", shows: [
    { time: "12:30", film: "Sardaar Ji 4", end: "14:52" },
    { time: "16:00", film: "Sardaar Ji 4", end: "18:22", flag: "audit" },
    { time: "19:30", film: "Lahore Diaries", end: "21:38" },
    { time: "22:30", film: "Pathaan 2", end: "01:06" },
  ]},
  { screen: "Ultra 1", site: "Lahore", shows: [
    { time: "11:30", film: "Avatar: Fire and Ash", end: "14:42" },
    { time: "15:30", film: "Avatar: Fire and Ash", end: "18:42" },
    { time: "19:30", film: "Avatar: Fire and Ash", end: "22:42" },
    { time: "22:50", film: "Avatar: Fire and Ash", end: "02:02", flag: "tight" },
  ]},
  { screen: "Ultra 2", site: "Lahore", shows: [
    { time: "12:00", film: "Pathaan 2", end: "14:36" },
    { time: "15:30", film: "Jawan Returns", end: "18:11" },
    { time: "19:00", film: "Pathaan 2", end: "21:36" },
    { time: "22:30", film: "Pathaan 2", end: "01:06", flag: "low-occ" },
  ]},
  { screen: "Screen 6", site: "Lahore", shows: [
    { time: "13:00", film: "Wonder of the Seas", end: "15:14" },
    { time: "16:00", film: "Deadpool: Legacy", end: "18:02" },
    { time: "19:30", film: "Jawan Returns", end: "22:11" },
  ]},
  { screen: "Screen 7", site: "Lahore", shows: [
    { time: "12:00", film: "Pathaan 2", end: "14:36" },
    { time: "15:00", film: "Pathaan 2", end: "17:36" },
    { time: "18:00", film: "Pathaan 2", end: "20:36", flag: "audit" },
    { time: "21:00", film: "Pathaan 2", end: "23:36" },
  ]},
  { screen: "Screen 8", site: "Lahore", shows: [
    { time: "12:30", film: "Jawan Returns", end: "15:11" },
    { time: "15:00", film: "Jawan Returns", end: "17:41" },
    { time: "18:30", film: "Deadpool: Legacy", end: "20:32" },
    { time: "21:30", film: "Jawan Returns", end: "00:11" },
  ]},
  { screen: "Screen 9", site: "Lahore", shows: [
    { time: "12:00", film: "Wonder of the Seas", end: "14:14" },
    { time: "15:00", film: "Lahore Diaries", end: "17:08" },
    { time: "17:30", film: "Deadpool: Legacy", end: "19:32", flag: "audit" },
    { time: "20:30", film: "Sardaar Ji 4", end: "22:52" },
  ]},
  { screen: "Titanium 10", site: "Lahore", shows: [
    { time: "14:00", film: "Avatar: Fire and Ash", end: "17:12" },
    { time: "18:00", film: "Mission: Impossible — Final Reckoning", end: "20:49" },
    { time: "21:00", film: "Mission: Impossible — Final Reckoning", end: "23:49" },
  ]},
  { screen: "Titanium 11", site: "Lahore", shows: [
    { time: "14:30", film: "Pathaan 2", end: "17:06" },
    { time: "18:00", film: "Avatar: Fire and Ash", end: "21:12" },
    { time: "21:30", film: "Avatar: Fire and Ash", end: "00:42" },
  ]},
  { screen: "Multan A", site: "Multan", shows: [
    { time: "12:00", film: "Avatar: Fire and Ash", end: "15:12" },
    { time: "16:00", film: "Pathaan 2", end: "18:36" },
    { time: "19:30", film: "Avatar: Fire and Ash", end: "22:42" },
  ]},
  { screen: "Multan B", site: "Multan", shows: [
    { time: "13:00", film: "Sardaar Ji 4", end: "15:22" },
    { time: "17:00", film: "Sardaar Ji 4", end: "19:22", flag: "audit" },
    { time: "20:00", film: "Pathaan 2", end: "22:36" },
  ]},
];

// ---------- HELPERS ----------
const fmtPKR = (n) => "PKR " + n.toLocaleString("en-PK");
const fmtPKRShort = (n) => {
  if (n >= 1_000_000) return "PKR " + (n / 1_000_000).toFixed(2) + "M";
  if (n >= 1_000) return "PKR " + (n / 1_000).toFixed(1) + "k";
  return "PKR " + n;
};

// ---------- ATOMS ----------
const Card = ({ children, className = "", style = {} }) => (
  <div
    className={"relative " + className}
    style={{
      background: C.surface,
      border: `1px solid ${C.border}`,
      borderRadius: 4,
      ...style,
    }}
  >
    {children}
  </div>
);

const Pill = ({ children, tone = "muted" }) => {
  const tones = {
    muted: { bg: C.surface2, color: C.muted, border: C.border },
    gold: { bg: "rgba(232,184,95,0.10)", color: C.gold, border: "rgba(232,184,95,0.25)" },
    red: { bg: "rgba(196,69,54,0.10)", color: "#E07566", border: "rgba(196,69,54,0.30)" },
    green: { bg: "rgba(123,160,91,0.10)", color: C.green, border: "rgba(123,160,91,0.30)" },
    blue: { bg: "rgba(107,143,181,0.10)", color: C.blue, border: "rgba(107,143,181,0.30)" },
  };
  const t = tones[tone] || tones.muted;
  return (
    <span
      className="inline-flex items-center text-[10px] uppercase tracking-[0.12em] px-2 py-0.5"
      style={{ background: t.bg, color: t.color, border: `1px solid ${t.border}`, borderRadius: 2, fontFamily: "Geist Mono, monospace" }}
    >
      {children}
    </span>
  );
};

const SectionLabel = ({ children, right }) => (
  <div className="flex items-center justify-between mb-4">
    <div
      className="text-[10px] uppercase tracking-[0.18em]"
      style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}
    >
      {children}
    </div>
    {right}
  </div>
);

// ---------- SIDEBAR ----------
const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "ops-chat", label: "Ops & Accounting", icon: MessageSquare },
  { id: "scheduling", label: "Scheduling", icon: CalendarDays },
  { id: "hall-audit", label: "Hall Auditing", icon: Camera, badge: 4 },
  { id: "inventory", label: "Inventory Auditing", icon: Package, badge: 3 },
];

const Sidebar = ({ active, setActive, site, setSite }) => (
  <aside
    className="flex flex-col"
    style={{
      width: 248,
      background: C.surface,
      borderRight: `1px solid ${C.border}`,
      flexShrink: 0,
    }}
  >
    {/* Brand */}
    <div className="px-5 py-5" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
      <div className="flex items-baseline gap-2">
        <div
          className="text-xl"
          style={{
            fontFamily: "Fraunces, serif",
            fontWeight: 500,
            letterSpacing: "-0.02em",
            color: C.text,
          }}
        >
          Universal
        </div>
        <div
          className="text-[10px] uppercase tracking-[0.20em]"
          style={{ color: C.gold, fontFamily: "Geist Mono, monospace" }}
        >
          OS
        </div>
      </div>
      <div
        className="text-[10px] uppercase tracking-[0.16em] mt-1"
        style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}
      >
        Cinemas — Operations
      </div>
    </div>

    {/* Site selector */}
    <div className="px-3 pt-4 pb-2">
      <div
        className="text-[9px] uppercase tracking-[0.20em] px-2 mb-2"
        style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}
      >
        Site
      </div>
      <div className="flex gap-1">
        {[
          { id: "all", label: "All" },
          { id: "lahore", label: "Lahore" },
          { id: "multan", label: "Multan" },
        ].map((s) => (
          <button
            key={s.id}
            onClick={() => setSite(s.id)}
            className="flex-1 text-[11px] py-1.5 transition-colors"
            style={{
              background: site === s.id ? C.gold : "transparent",
              color: site === s.id ? C.bg : C.muted,
              border: `1px solid ${site === s.id ? C.gold : C.border}`,
              borderRadius: 2,
              fontFamily: "Geist Mono, monospace",
              fontWeight: site === s.id ? 600 : 400,
            }}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>

    {/* Nav */}
    <nav className="flex-1 px-3 py-3">
      {NAV.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className="w-full flex items-center gap-3 px-3 py-2.5 mb-0.5 transition-colors text-left"
            style={{
              background: isActive ? "rgba(232,184,95,0.08)" : "transparent",
              borderLeft: `2px solid ${isActive ? C.gold : "transparent"}`,
              color: isActive ? C.text : C.muted,
              borderRadius: 0,
            }}
            onMouseEnter={(e) => {
              if (!isActive) e.currentTarget.style.color = C.text;
            }}
            onMouseLeave={(e) => {
              if (!isActive) e.currentTarget.style.color = C.muted;
            }}
          >
            <Icon size={15} strokeWidth={1.5} />
            <span style={{ fontFamily: "Geist, sans-serif", fontSize: 13, fontWeight: 400 }}>
              {item.label}
            </span>
            {item.badge ? (
              <span
                className="ml-auto text-[9px] px-1.5 py-0.5"
                style={{
                  background: "rgba(196,69,54,0.15)",
                  color: "#E07566",
                  borderRadius: 2,
                  fontFamily: "Geist Mono, monospace",
                }}
              >
                {item.badge}
              </span>
            ) : null}
          </button>
        );
      })}
    </nav>

    {/* Vista status */}
    <div className="px-3 pb-3">
      <div
        className="px-3 py-2.5"
        style={{
          background: "rgba(196,69,54,0.06)",
          border: `1px solid rgba(196,69,54,0.20)`,
          borderRadius: 2,
        }}
      >
        <div className="flex items-center gap-1.5 mb-1">
          <Database size={11} style={{ color: "#E07566" }} />
          <div
            className="text-[9px] uppercase tracking-[0.16em]"
            style={{ color: "#E07566", fontFamily: "Geist Mono, monospace" }}
          >
            Vista — Disconnected
          </div>
        </div>
        <div className="text-[10px]" style={{ color: C.muted, fontFamily: "Geist, sans-serif", lineHeight: 1.5 }}>
          Pipeline pending. Operating on uploaded snapshots.
        </div>
      </div>
    </div>

    {/* Footer */}
    <div
      className="px-4 py-3 flex items-center gap-2"
      style={{ borderTop: `1px solid ${C.borderSoft}` }}
    >
      <div
        className="w-7 h-7 flex items-center justify-center text-[11px]"
        style={{
          background: C.gold,
          color: C.bg,
          fontFamily: "Geist, sans-serif",
          fontWeight: 600,
          borderRadius: 2,
        }}
      >
        OW
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[12px] truncate" style={{ color: C.text, fontFamily: "Geist, sans-serif" }}>
          Owner
        </div>
        <div
          className="text-[10px] truncate"
          style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}
        >
          admin@universalcinemas.com
        </div>
      </div>
      <button style={{ color: C.muted }}>
        <Settings size={14} strokeWidth={1.5} />
      </button>
    </div>
  </aside>
);

// ---------- HEADER ----------
const Header = ({ active, site }) => {
  const titles = {
    dashboard: "Dashboard",
    "ops-chat": "Ops & Accounting Chat",
    scheduling: "Scheduling",
    "hall-audit": "Hall Auditing",
    inventory: "Inventory Auditing",
  };
  const subtitles = {
    dashboard: "Live operating snapshot across all sites",
    "ops-chat": "Ask questions about revenue, reconciliation, and finance",
    scheduling: "Plan, optimise and detect conflicts in showtimes",
    "hall-audit": "Camera-detected admits vs ticketed admits — variance flagging",
    inventory: "Stock levels, theoretical vs actual depletion, shrinkage alerts",
  };
  return (
    <header
      className="px-8 py-5 flex items-end justify-between"
      style={{ borderBottom: `1px solid ${C.border}`, background: C.bg }}
    >
      <div>
        <div className="flex items-center gap-3 mb-1">
          <h1
            className="text-3xl"
            style={{
              fontFamily: "Fraunces, serif",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              color: C.text,
            }}
          >
            {titles[active]}
          </h1>
          <Pill tone="muted">{site === "all" ? "All Sites" : site === "lahore" ? "Lahore — Emporium" : "Multan"}</Pill>
        </div>
        <div className="text-[12px]" style={{ color: C.muted, fontFamily: "Geist, sans-serif" }}>
          {subtitles[active]}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div
          className="flex items-center gap-2 px-3 py-1.5"
          style={{
            background: C.surface,
            border: `1px solid ${C.border}`,
            borderRadius: 2,
          }}
        >
          <Search size={12} style={{ color: C.mutedDim }} strokeWidth={1.5} />
          <input
            placeholder="Search…"
            className="bg-transparent outline-none text-[12px] w-40"
            style={{ color: C.text, fontFamily: "Geist, sans-serif" }}
          />
        </div>
        <button
          className="relative w-8 h-8 flex items-center justify-center"
          style={{ background: C.surface, border: `1px solid ${C.border}`, color: C.muted, borderRadius: 2 }}
        >
          <Bell size={13} strokeWidth={1.5} />
          <span
            className="absolute -top-1 -right-1 w-3.5 h-3.5 flex items-center justify-center text-[8px]"
            style={{ background: C.red, color: C.text, borderRadius: 999, fontFamily: "Geist Mono, monospace" }}
          >
            7
          </span>
        </button>
      </div>
    </header>
  );
};

// ---------- DASHBOARD ----------
const KPICard = ({ label, value, delta, icon: Icon, format = "number" }) => {
  const positive = delta >= 0;
  const neutral = label === "Open Alerts";
  const isGood = neutral ? !positive : positive;
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between mb-3">
        <div
          className="text-[10px] uppercase tracking-[0.16em]"
          style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}
        >
          {label}
        </div>
        <Icon size={14} strokeWidth={1.5} style={{ color: C.mutedDim }} />
      </div>
      <div
        className="text-[34px] leading-none mb-2"
        style={{ color: C.text, fontFamily: "Fraunces, serif", fontWeight: 400, letterSpacing: "-0.02em" }}
      >
        {value}
      </div>
      <div className="flex items-center gap-1">
        {positive ? (
          <ArrowUpRight size={12} style={{ color: isGood ? C.green : "#E07566" }} />
        ) : (
          <ArrowDownRight size={12} style={{ color: isGood ? C.green : "#E07566" }} />
        )}
        <span
          className="text-[11px]"
          style={{ color: isGood ? C.green : "#E07566", fontFamily: "Geist Mono, monospace" }}
        >
          {positive ? "+" : ""}
          {delta}
          {format === "percent" ? "pp" : "%"}
        </span>
        <span
          className="text-[10px] ml-1"
          style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}
        >
          vs yesterday
        </span>
      </div>
    </Card>
  );
};

const Dashboard = ({ site }) => {
  const filteredAlerts = ALERTS.filter(
    (a) => site === "all" || a.site.toLowerCase() === site
  );

  return (
    <div className="px-8 py-6 space-y-6">
      {/* Theft headline strip */}
      <div
        className="p-5 flex items-center gap-5"
        style={{
          background: "linear-gradient(90deg, rgba(196,69,54,0.10) 0%, rgba(196,69,54,0.02) 100%)",
          border: `1px solid rgba(196,69,54,0.30)`,
          borderRadius: 4,
        }}
      >
        <div
          className="w-11 h-11 flex items-center justify-center flex-shrink-0"
          style={{
            background: "rgba(196,69,54,0.15)",
            border: `1px solid rgba(196,69,54,0.30)`,
            borderRadius: 2,
          }}
        >
          <ShieldAlert size={20} style={{ color: "#E07566" }} strokeWidth={1.5} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-[10px] uppercase tracking-[0.18em]"
              style={{ color: "#E07566", fontFamily: "Geist Mono, monospace" }}
            >
              AI Flagged Today
            </span>
            <Pill tone="red">4 audits</Pill>
          </div>
          <div
            className="text-[20px] leading-tight"
            style={{ color: C.text, fontFamily: "Fraunces, serif", fontWeight: 400 }}
          >
            <span style={{ color: C.gold }}>{fmtPKR(192_000)}</span> in unaccounted admissions across 4 shows
          </div>
          <div className="text-[12px] mt-1" style={{ color: C.muted, fontFamily: "Geist, sans-serif" }}>
            Camera-detected attendance exceeded ticketed admits by 128 seats. Likely manual ticketing — review flagged shows in Hall Auditing.
          </div>
        </div>
        <button
          className="px-4 py-2 text-[11px] uppercase tracking-[0.14em] flex items-center gap-2"
          style={{
            background: C.gold,
            color: C.bg,
            fontFamily: "Geist Mono, monospace",
            fontWeight: 600,
            borderRadius: 2,
          }}
        >
          Review Audits <ChevronRight size={12} />
        </button>
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-4 gap-4">
        <KPICard label="Today's Revenue" value={fmtPKRShort(todayKPIs.revenue)} delta={todayKPIs.revenueDelta} icon={DollarSign} />
        <KPICard label="Total Admits" value={todayKPIs.admits.toLocaleString()} delta={todayKPIs.admitsDelta} icon={Users} />
        <KPICard label="Avg. Occupancy" value={todayKPIs.occupancy + "%"} delta={todayKPIs.occupancyDelta} icon={Film} format="percent" />
        <KPICard label="Open Alerts" value={todayKPIs.alerts} delta={todayKPIs.alertsDelta} icon={AlertTriangle} />
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Hourly admits */}
        <Card className="col-span-2 p-5">
          <SectionLabel right={<Pill tone="muted">Today</Pill>}>Hourly Admits</SectionLabel>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyAdmits} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis
                  dataKey="h"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: C.mutedDim, fontSize: 10, fontFamily: "Geist Mono, monospace" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: C.mutedDim, fontSize: 10, fontFamily: "Geist Mono, monospace" }}
                />
                <Tooltip
                  contentStyle={{
                    background: C.surface2,
                    border: `1px solid ${C.border}`,
                    borderRadius: 2,
                    fontSize: 11,
                    fontFamily: "Geist Mono, monospace",
                    color: C.text,
                  }}
                  cursor={{ stroke: C.borderSoft }}
                />
                <Line type="monotone" dataKey="admits" stroke={C.gold} strokeWidth={1.5} dot={{ fill: C.gold, r: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Revenue by type */}
        <Card className="p-5">
          <SectionLabel>Revenue by Hall Type</SectionLabel>
          <div className="space-y-3">
            {revenueByType.map((r) => {
              const max = Math.max(...revenueByType.map((x) => x.revenue));
              const pct = (r.revenue / max) * 100;
              return (
                <div key={r.type}>
                  <div className="flex justify-between text-[11px] mb-1.5">
                    <span style={{ color: C.text, fontFamily: "Geist, sans-serif" }}>{r.type}</span>
                    <span style={{ color: C.muted, fontFamily: "Geist Mono, monospace" }}>{fmtPKRShort(r.revenue)}</span>
                  </div>
                  <div className="h-1.5" style={{ background: C.surface2, borderRadius: 1 }}>
                    <div style={{ width: pct + "%", background: r.color, height: "100%", borderRadius: 1 }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Alerts feed */}
      <Card className="p-5">
        <SectionLabel
          right={
            <button
              className="text-[10px] uppercase tracking-[0.14em] flex items-center gap-1"
              style={{ color: C.gold, fontFamily: "Geist Mono, monospace" }}
            >
              View all <ChevronRight size={11} />
            </button>
          }
        >
          AI Alerts Feed
        </SectionLabel>
        <div className="space-y-2">
          {filteredAlerts.slice(0, 6).map((alert) => {
            const tone =
              alert.severity === "critical"
                ? { color: "#E07566", bg: "rgba(196,69,54,0.06)", border: "rgba(196,69,54,0.20)" }
                : alert.severity === "warning"
                ? { color: C.gold, bg: "rgba(232,184,95,0.05)", border: "rgba(232,184,95,0.18)" }
                : { color: C.blue, bg: "rgba(107,143,181,0.05)", border: "rgba(107,143,181,0.18)" };
            return (
              <div
                key={alert.id}
                className="p-3 flex gap-3 transition-colors cursor-pointer"
                style={{
                  background: tone.bg,
                  border: `1px solid ${tone.border}`,
                  borderRadius: 2,
                }}
              >
                <div
                  className="w-1 self-stretch"
                  style={{ background: tone.color, borderRadius: 1, flexShrink: 0 }}
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Pill tone={alert.severity === "critical" ? "red" : alert.severity === "warning" ? "gold" : "blue"}>
                      {alert.type}
                    </Pill>
                    <span
                      className="text-[10px]"
                      style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}
                    >
                      {alert.site} · {alert.time}
                    </span>
                  </div>
                  <div
                    className="text-[13px] mb-0.5"
                    style={{ color: C.text, fontFamily: "Geist, sans-serif", fontWeight: 500 }}
                  >
                    {alert.title}
                  </div>
                  <div className="text-[12px]" style={{ color: C.muted, fontFamily: "Geist, sans-serif", lineHeight: 1.5 }}>
                    {alert.body}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

// ---------- OPS & ACCOUNTING CHAT (real Claude API) ----------
const OPS_SUGGESTIONS = [
  "What was Gold screen revenue last week?",
  "Reconcile yesterday's cash drawer for Lahore",
  "Variance between admits & tickets sold today",
  "Which hall type has best PKR/seat efficiency?",
];

const SYSTEM_PROMPT = `You are the operations and accounting assistant for Universal Cinemas, a cinema chain in Pakistan with two sites:

LAHORE (Emporium Mall) — 11 screens:
- Gold 1, Gold 2 (34 seats each, premium) — PKR 3,000/ticket
- Screen 3, 6, 7, 8, 9 (Regular, 80-270 seats) — PKR 1,500/ticket
- Ultra 1, Ultra 2 (450 seats each, large format) — PKR 2,000/ticket
- Titanium 10, Titanium 11 (22 seats each, ultra-premium) — PKR 6,000/ticket

MULTAN — 2 screens (Multan A, Multan B), 300 seats each, regular pricing PKR 1,500.

Total daily capacity: ~14,000 admits across 13 screens.

Today's snapshot:
- Revenue: PKR 4,287,500 (+8.2% vs yesterday)
- Admits: 9,240 (-2.1%)
- Avg occupancy: 64.3%
- 4 hall audits flagged for variance — total PKR 192,000 unaccounted
- Inventory shrinkage on Popcorn Large at 14.6% (Lahore)
- 1 schedule conflict (Ultra 1 cleaning window)

The owner is concerned about: theft via manual ticket sales by GMs, inventory shrinkage, and schedule errors causing revenue loss.

Be concise, use PKR formatting, reference specific halls and shows when possible. If asked about data not in your context, say you'll need that data uploaded since the Vista pipeline isn't connected yet. Prefer short bullet answers and small tables. Numbers should be in PKR with thousands separators.`;

const OpsChat = () => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "I'm hooked into your operating snapshot for today. Ask me about revenue, admits, hall variance, or accounting reconciliation. When the Vista pipeline is live, I'll have full historical access — for now I'm working off uploaded snapshots.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const send = async (text) => {
    const userMsg = text || input;
    if (!userMsg.trim() || loading) return;
    const newMessages = [...messages, { role: "user", content: userMsg }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const reply = data.content
        ?.filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n") || "Sorry, I couldn't generate a response.";
      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch (err) {
      setMessages([
        ...newMessages,
        { role: "assistant", content: "Connection error. Check that the Vista pipeline / API is reachable." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col" style={{ height: "calc(100vh - 97px)" }}>
      {/* Suggestions */}
      {messages.length === 1 && (
        <div className="px-8 pt-6">
          <div
            className="text-[10px] uppercase tracking-[0.18em] mb-3"
            style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}
          >
            Try asking
          </div>
          <div className="grid grid-cols-2 gap-2 max-w-3xl">
            {OPS_SUGGESTIONS.map((s, i) => (
              <button
                key={i}
                onClick={() => send(s)}
                className="text-left px-4 py-3 text-[12px] transition-colors"
                style={{
                  background: C.surface,
                  border: `1px solid ${C.border}`,
                  color: C.muted,
                  fontFamily: "Geist, sans-serif",
                  borderRadius: 2,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = C.gold;
                  e.currentTarget.style.color = C.text;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = C.border;
                  e.currentTarget.style.color = C.muted;
                }}
              >
                <Sparkles size={11} className="inline mr-2" style={{ color: C.gold }} />
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-8 py-6 space-y-4 max-w-4xl w-full mx-auto">
        {messages.map((m, i) => (
          <div key={i} className={"flex gap-3 " + (m.role === "user" ? "flex-row-reverse" : "")}>
            <div
              className="w-7 h-7 flex-shrink-0 flex items-center justify-center text-[10px]"
              style={{
                background: m.role === "user" ? C.surface2 : C.gold,
                color: m.role === "user" ? C.muted : C.bg,
                fontFamily: "Geist Mono, monospace",
                fontWeight: 600,
                borderRadius: 2,
                border: m.role === "user" ? `1px solid ${C.border}` : "none",
              }}
            >
              {m.role === "user" ? "OW" : "AI"}
            </div>
            <div
              className="px-4 py-3 max-w-[80%]"
              style={{
                background: m.role === "user" ? C.surface : "transparent",
                border: m.role === "user" ? `1px solid ${C.border}` : "none",
                color: C.text,
                fontFamily: "Geist, sans-serif",
                fontSize: 13,
                lineHeight: 1.6,
                borderRadius: 2,
                whiteSpace: "pre-wrap",
              }}
            >
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div
              className="w-7 h-7 flex items-center justify-center"
              style={{ background: C.gold, color: C.bg, borderRadius: 2 }}
            >
              <Loader2 size={12} className="animate-spin" />
            </div>
            <div className="px-4 py-3 text-[12px]" style={{ color: C.muted, fontFamily: "Geist, sans-serif" }}>
              Analysing…
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="px-8 pb-6 pt-3" style={{ borderTop: `1px solid ${C.border}` }}>
        <div className="max-w-4xl mx-auto">
          <div
            className="flex items-end gap-2 px-4 py-3"
            style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 2 }}
          >
            <button style={{ color: C.mutedDim }}>
              <Upload size={14} strokeWidth={1.5} />
            </button>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder="Ask about revenue, admits, reconciliation…"
              rows={1}
              className="flex-1 bg-transparent outline-none resize-none"
              style={{ color: C.text, fontFamily: "Geist, sans-serif", fontSize: 13, lineHeight: 1.5 }}
            />
            <button
              onClick={() => send()}
              disabled={!input.trim() || loading}
              className="w-7 h-7 flex items-center justify-center"
              style={{
                background: input.trim() && !loading ? C.gold : C.surface2,
                color: input.trim() && !loading ? C.bg : C.mutedDim,
                borderRadius: 2,
              }}
            >
              <Send size={12} />
            </button>
          </div>
          <div
            className="text-[10px] mt-2 text-center"
            style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}
          >
            Vista pipeline disconnected — answers grounded in latest uploaded snapshot
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- SCHEDULING ----------
const Scheduling = ({ site }) => {
  const filtered = SCHEDULE.filter(
    (s) => site === "all" || s.site.toLowerCase() === site
  );

  const hours = Array.from({ length: 16 }, (_, i) => i + 10); // 10AM to 1AM next day

  const timeToPx = (t) => {
    const [h, m] = t.split(":").map(Number);
    const totalMin = (h < 10 ? h + 24 : h) * 60 + m;
    const startMin = 10 * 60;
    return ((totalMin - startMin) / 60) * 80; // 80px per hour
  };

  return (
    <div className="px-8 py-6 space-y-5">
      <div className="flex items-center gap-3">
        <div
          className="px-4 py-2 flex items-center gap-2"
          style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 2 }}
        >
          <Clock size={12} style={{ color: C.muted }} />
          <span className="text-[11px]" style={{ color: C.text, fontFamily: "Geist Mono, monospace" }}>
            Wed, 06 May 2026
          </span>
        </div>
        <div className="flex-1" />
        <button
          className="px-4 py-2 text-[11px] flex items-center gap-2"
          style={{ background: C.surface, border: `1px solid ${C.border}`, color: C.muted, borderRadius: 2, fontFamily: "Geist Mono, monospace" }}
        >
          <Upload size={11} /> Upload schedule
        </button>
        <button
          className="px-4 py-2 text-[11px] uppercase tracking-[0.14em] flex items-center gap-2"
          style={{ background: C.gold, color: C.bg, fontFamily: "Geist Mono, monospace", fontWeight: 600, borderRadius: 2 }}
        >
          <Sparkles size={11} /> AI Optimise
        </button>
      </div>

      {/* Conflict summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="text-[10px] uppercase tracking-[0.16em] mb-2" style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}>
            Total Shows Today
          </div>
          <div className="text-[28px]" style={{ color: C.text, fontFamily: "Fraunces, serif" }}>
            {filtered.reduce((a, s) => a + s.shows.length, 0)}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-[10px] uppercase tracking-[0.16em] mb-2" style={{ color: "#E07566", fontFamily: "Geist Mono, monospace" }}>
            Conflicts Detected
          </div>
          <div className="text-[28px]" style={{ color: C.text, fontFamily: "Fraunces, serif" }}>
            1
          </div>
          <div className="text-[11px] mt-1" style={{ color: C.muted, fontFamily: "Geist, sans-serif" }}>
            Ultra 1 cleaning window — 16min &lt; 25min SLA
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-[10px] uppercase tracking-[0.16em] mb-2" style={{ color: C.gold, fontFamily: "Geist Mono, monospace" }}>
            Low-Occupancy Slots
          </div>
          <div className="text-[28px]" style={{ color: C.text, fontFamily: "Fraunces, serif" }}>
            1
          </div>
          <div className="text-[11px] mt-1" style={{ color: C.muted, fontFamily: "Geist, sans-serif" }}>
            Ultra 2 — 22:30 Pathaan 2 (18% avg)
          </div>
        </Card>
      </div>

      {/* Gantt */}
      <Card className="overflow-hidden">
        <div className="flex" style={{ borderBottom: `1px solid ${C.border}` }}>
          <div
            className="w-32 flex-shrink-0 px-4 py-2.5 text-[10px] uppercase tracking-[0.16em]"
            style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace", borderRight: `1px solid ${C.border}` }}
          >
            Screen
          </div>
          <div className="flex-1 overflow-x-auto">
            <div className="flex" style={{ minWidth: hours.length * 80 }}>
              {hours.map((h) => (
                <div
                  key={h}
                  className="flex-shrink-0 px-2 py-2.5 text-[10px]"
                  style={{
                    width: 80,
                    color: C.mutedDim,
                    fontFamily: "Geist Mono, monospace",
                    borderRight: `1px solid ${C.borderSoft}`,
                  }}
                >
                  {h > 24 ? (h - 24) + ":00" : h + ":00"}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          {filtered.map((row, idx) => (
            <div key={row.screen} className="flex" style={{ borderBottom: idx < filtered.length - 1 ? `1px solid ${C.borderSoft}` : "none" }}>
              <div
                className="w-32 flex-shrink-0 px-4 py-3 flex items-center"
                style={{ borderRight: `1px solid ${C.border}` }}
              >
                <div>
                  <div className="text-[12px]" style={{ color: C.text, fontFamily: "Geist, sans-serif", fontWeight: 500 }}>
                    {row.screen}
                  </div>
                  <div className="text-[10px]" style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}>
                    {row.site}
                  </div>
                </div>
              </div>
              <div className="flex-1 overflow-x-auto">
                <div className="relative" style={{ minWidth: hours.length * 80, height: 56 }}>
                  {/* Hour gridlines */}
                  {hours.map((h, i) => (
                    <div
                      key={h}
                      className="absolute top-0 bottom-0"
                      style={{ left: i * 80, width: 1, background: C.borderSoft }}
                    />
                  ))}
                  {/* Shows */}
                  {row.shows.map((show, i) => {
                    const startPx = timeToPx(show.time);
                    const endPx = timeToPx(show.end);
                    const width = Math.max(endPx - startPx, 30);
                    const flagged = show.flag === "audit";
                    const tight = show.flag === "tight";
                    const lowOcc = show.flag === "low-occ";
                    const bg = flagged
                      ? "rgba(196,69,54,0.20)"
                      : tight
                      ? "rgba(232,184,95,0.20)"
                      : lowOcc
                      ? "rgba(232,184,95,0.12)"
                      : "rgba(232,184,95,0.08)";
                    const border = flagged
                      ? "rgba(196,69,54,0.50)"
                      : tight
                      ? "rgba(232,184,95,0.50)"
                      : lowOcc
                      ? "rgba(232,184,95,0.30)"
                      : "rgba(232,184,95,0.25)";
                    return (
                      <div
                        key={i}
                        className="absolute top-1.5 bottom-1.5 px-2 flex flex-col justify-center overflow-hidden"
                        style={{
                          left: startPx,
                          width: width,
                          background: bg,
                          border: `1px solid ${border}`,
                          borderRadius: 2,
                          cursor: "pointer",
                        }}
                      >
                        <div
                          className="text-[10px] truncate"
                          style={{ color: C.text, fontFamily: "Geist, sans-serif", fontWeight: 500 }}
                        >
                          {show.film}
                        </div>
                        <div className="text-[9px]" style={{ color: C.muted, fontFamily: "Geist Mono, monospace" }}>
                          {show.time}–{show.end}
                          {flagged && " · audit"}
                          {tight && " · tight"}
                          {lowOcc && " · low occ"}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Legend */}
      <div className="flex items-center gap-4 text-[10px]" style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3" style={{ background: "rgba(232,184,95,0.20)", border: `1px solid rgba(232,184,95,0.40)`, borderRadius: 1 }} />
          Scheduled
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3" style={{ background: "rgba(196,69,54,0.20)", border: `1px solid rgba(196,69,54,0.50)`, borderRadius: 1 }} />
          Audit flagged
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3" style={{ background: "rgba(232,184,95,0.20)", border: `1px solid rgba(232,184,95,0.50)`, borderRadius: 1 }} />
          Tight turnover
        </div>
      </div>
    </div>
  );
};

// ---------- HALL AUDITING ----------
const HallAudit = ({ site }) => {
  const [selected, setSelected] = useState(HALL_AUDITS[0]);
  const filtered = HALL_AUDITS.filter(
    (a) => site === "all" || a.site.toLowerCase() === site
  );

  const totalGap = filtered.reduce((s, a) => s + a.revenueGap, 0);
  const flaggedCount = filtered.filter((a) => a.status === "flagged").length;

  return (
    <div className="px-8 py-6 space-y-5">
      {/* Summary strip */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-[10px] uppercase tracking-[0.16em] mb-2" style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}>
            Audits Today
          </div>
          <div className="text-[28px]" style={{ color: C.text, fontFamily: "Fraunces, serif" }}>
            {filtered.length}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-[10px] uppercase tracking-[0.16em] mb-2" style={{ color: "#E07566", fontFamily: "Geist Mono, monospace" }}>
            Flagged
          </div>
          <div className="text-[28px]" style={{ color: "#E07566", fontFamily: "Fraunces, serif" }}>
            {flaggedCount}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-[10px] uppercase tracking-[0.16em] mb-2" style={{ color: C.gold, fontFamily: "Geist Mono, monospace" }}>
            Unaccounted Revenue
          </div>
          <div className="text-[28px]" style={{ color: C.text, fontFamily: "Fraunces, serif" }}>
            {fmtPKRShort(totalGap)}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-[10px] uppercase tracking-[0.16em] mb-2" style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}>
            Cameras Online
          </div>
          <div className="text-[28px]" style={{ color: C.text, fontFamily: "Fraunces, serif" }}>
            13<span className="text-[18px]" style={{ color: C.mutedDim }}>/13</span>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-5 gap-4">
        {/* List */}
        <Card className="col-span-2 overflow-hidden">
          <div className="px-4 py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
            <div className="text-[10px] uppercase tracking-[0.18em]" style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}>
              Today's Audits
            </div>
          </div>
          <div style={{ maxHeight: 540, overflowY: "auto" }}>
            {filtered.map((a) => {
              const isSel = selected.id === a.id;
              const tone =
                a.status === "flagged"
                  ? { color: "#E07566", bg: "rgba(196,69,54,0.04)" }
                  : a.status === "minor"
                  ? { color: C.gold, bg: "rgba(232,184,95,0.03)" }
                  : { color: C.green, bg: "transparent" };
              return (
                <button
                  key={a.id}
                  onClick={() => setSelected(a)}
                  className="w-full text-left px-4 py-3 transition-colors"
                  style={{
                    borderBottom: `1px solid ${C.borderSoft}`,
                    background: isSel ? "rgba(232,184,95,0.06)" : tone.bg,
                    borderLeft: `2px solid ${isSel ? C.gold : "transparent"}`,
                  }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-[12px]" style={{ color: C.text, fontFamily: "Geist, sans-serif", fontWeight: 500 }}>
                      {a.screen} · {a.showtime}
                    </div>
                    {a.status === "flagged" && <ShieldAlert size={12} style={{ color: tone.color }} />}
                    {a.status === "clean" && <CheckCircle2 size={12} style={{ color: tone.color }} />}
                  </div>
                  <div className="text-[11px] truncate mb-1.5" style={{ color: C.muted, fontFamily: "Geist, sans-serif" }}>
                    {a.film}
                  </div>
                  <div className="flex items-center gap-2 text-[10px]" style={{ fontFamily: "Geist Mono, monospace" }}>
                    <span style={{ color: C.muted }}>
                      AI:{" "}
                      <span style={{ color: C.text }}>{a.detected}</span>
                    </span>
                    <span style={{ color: C.mutedDim }}>·</span>
                    <span style={{ color: C.muted }}>
                      Vista:{" "}
                      <span style={{ color: C.text }}>{a.ticketed}</span>
                    </span>
                    <span style={{ color: C.mutedDim }}>·</span>
                    <span style={{ color: tone.color }}>
                      {a.variance > 0 ? "+" : ""}
                      {a.variance}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Detail */}
        <Card className="col-span-3 p-5">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Pill tone={selected.status === "flagged" ? "red" : selected.status === "minor" ? "gold" : "green"}>
                  {selected.status}
                </Pill>
                <span className="text-[11px]" style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}>
                  AI confidence {selected.confidence}%
                </span>
              </div>
              <div className="text-[22px]" style={{ color: C.text, fontFamily: "Fraunces, serif" }}>
                {selected.screen} · {selected.showtime}
              </div>
              <div className="text-[12px]" style={{ color: C.muted, fontFamily: "Geist, sans-serif" }}>
                {selected.film} · {selected.site}
              </div>
            </div>
            {/* Camera frame placeholder */}
            <div
              className="w-32 h-20 flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #1A1410 0%, #221813 100%)",
                border: `1px solid ${C.border}`,
                borderRadius: 2,
              }}
            >
              <Camera size={20} style={{ color: C.mutedDim }} strokeWidth={1.5} />
            </div>
          </div>

          {/* Detected vs ticketed visual */}
          <div className="grid grid-cols-2 gap-4 mb-5">
            <div className="p-4" style={{ background: C.surface2, borderRadius: 2 }}>
              <div className="flex items-center gap-2 mb-2">
                <Eye size={11} style={{ color: C.gold }} strokeWidth={1.5} />
                <div className="text-[10px] uppercase tracking-[0.16em]" style={{ color: C.gold, fontFamily: "Geist Mono, monospace" }}>
                  AI Detected
                </div>
              </div>
              <div className="text-[36px] leading-none" style={{ color: C.text, fontFamily: "Fraunces, serif" }}>
                {selected.detected}
              </div>
              <div className="text-[10px] mt-1" style={{ color: C.muted, fontFamily: "Geist Mono, monospace" }}>
                heads counted by camera
              </div>
            </div>
            <div className="p-4" style={{ background: C.surface2, borderRadius: 2 }}>
              <div className="flex items-center gap-2 mb-2">
                <Database size={11} style={{ color: C.blue }} strokeWidth={1.5} />
                <div className="text-[10px] uppercase tracking-[0.16em]" style={{ color: C.blue, fontFamily: "Geist Mono, monospace" }}>
                  Vista Ticketed
                </div>
              </div>
              <div className="text-[36px] leading-none" style={{ color: C.text, fontFamily: "Fraunces, serif" }}>
                {selected.ticketed}
              </div>
              <div className="text-[10px] mt-1" style={{ color: C.muted, fontFamily: "Geist Mono, monospace" }}>
                tickets sold via system
              </div>
            </div>
          </div>

          {/* Variance result */}
          <div
            className="p-4 mb-4"
            style={{
              background: selected.status === "flagged"
                ? "rgba(196,69,54,0.06)"
                : selected.status === "clean"
                ? "rgba(123,160,91,0.05)"
                : "rgba(232,184,95,0.05)",
              border: `1px solid ${selected.status === "flagged"
                ? "rgba(196,69,54,0.30)"
                : selected.status === "clean"
                ? "rgba(123,160,91,0.25)"
                : "rgba(232,184,95,0.25)"}`,
              borderRadius: 2,
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] mb-1" style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}>
                  Variance
                </div>
                <div className="text-[24px]" style={{ color: C.text, fontFamily: "Fraunces, serif" }}>
                  {selected.variance > 0 ? "+" : ""}
                  {selected.variance} seats
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-[0.16em] mb-1" style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}>
                  Estimated unaccounted
                </div>
                <div className="text-[24px]" style={{ color: selected.revenueGap > 0 ? "#E07566" : C.green, fontFamily: "Fraunces, serif" }}>
                  {fmtPKR(selected.revenueGap)}
                </div>
              </div>
            </div>
          </div>

          {selected.status === "flagged" && (
            <div className="space-y-2">
              <div className="text-[10px] uppercase tracking-[0.16em]" style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}>
                AI Assessment
              </div>
              <div className="text-[13px] p-3" style={{ background: C.surface2, color: C.text, fontFamily: "Geist, sans-serif", lineHeight: 1.6, borderRadius: 2 }}>
                Pattern matches manual-ticket scenario: significant variance ({selected.variance} seats) on a high-demand show with sub-capacity ticketed admits. Recommend pulling CCTV from box office between {selected.showtime.replace("PM", "")}–{selected.showtime} and cross-referencing GM on shift.
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  className="px-3 py-2 text-[11px] uppercase tracking-[0.14em]"
                  style={{ background: C.gold, color: C.bg, fontFamily: "Geist Mono, monospace", fontWeight: 600, borderRadius: 2 }}
                >
                  Open Investigation
                </button>
                <button
                  className="px-3 py-2 text-[11px] uppercase tracking-[0.14em]"
                  style={{ background: "transparent", color: C.muted, border: `1px solid ${C.border}`, fontFamily: "Geist Mono, monospace", borderRadius: 2 }}
                >
                  Mark False Positive
                </button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

// ---------- INVENTORY AUDITING ----------
const InventoryAudit = ({ site }) => {
  const filtered = INVENTORY.filter(
    (i) => site === "all" || i.site.toLowerCase() === site
  );
  const flagged = filtered.filter((i) => i.flagged);
  const totalShrinkagePKR = filtered.reduce((sum, i) => {
    const unitPrice = parseFloat((i.unit.match(/\d+/) || ["0"])[0]);
    return sum + Math.abs(i.variance) * unitPrice;
  }, 0);

  return (
    <div className="px-8 py-6 space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-[10px] uppercase tracking-[0.16em] mb-2" style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}>
            Tracked SKUs
          </div>
          <div className="text-[28px]" style={{ color: C.text, fontFamily: "Fraunces, serif" }}>
            {filtered.length}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-[10px] uppercase tracking-[0.16em] mb-2" style={{ color: "#E07566", fontFamily: "Geist Mono, monospace" }}>
            Shrinkage Flagged
          </div>
          <div className="text-[28px]" style={{ color: "#E07566", fontFamily: "Fraunces, serif" }}>
            {flagged.length}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-[10px] uppercase tracking-[0.16em] mb-2" style={{ color: C.gold, fontFamily: "Geist Mono, monospace" }}>
            Today's Variance Cost
          </div>
          <div className="text-[28px]" style={{ color: C.text, fontFamily: "Fraunces, serif" }}>
            {fmtPKRShort(totalShrinkagePKR)}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-[10px] uppercase tracking-[0.16em] mb-2" style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}>
            Reorder Suggested
          </div>
          <div className="text-[28px]" style={{ color: C.text, fontFamily: "Fraunces, serif" }}>
            {filtered.filter((i) => i.reorder).length}
          </div>
        </Card>
      </div>

      {/* Inventory table */}
      <Card className="overflow-hidden">
        <div
          className="grid px-4 py-3 text-[10px] uppercase tracking-[0.14em]"
          style={{
            gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr 1fr",
            color: C.mutedDim,
            fontFamily: "Geist Mono, monospace",
            borderBottom: `1px solid ${C.border}`,
          }}
        >
          <div>SKU</div>
          <div>Site</div>
          <div className="text-right">Stock</div>
          <div className="text-right">Sold (Vista)</div>
          <div className="text-right">Depleted</div>
          <div className="text-right">Variance</div>
          <div className="text-right">Status</div>
        </div>
        {filtered.map((item, i) => {
          const isFlag = item.flagged;
          const stockPct = (item.stock / item.par) * 100;
          return (
            <div
              key={i}
              className="grid px-4 py-3.5 items-center"
              style={{
                gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr 1fr",
                borderBottom: i < filtered.length - 1 ? `1px solid ${C.borderSoft}` : "none",
                background: isFlag ? "rgba(196,69,54,0.03)" : "transparent",
              }}
            >
              <div>
                <div className="text-[13px]" style={{ color: C.text, fontFamily: "Geist, sans-serif", fontWeight: 500 }}>
                  {item.name}
                </div>
                <div className="text-[10px]" style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}>
                  {item.sku} · {item.unit}
                </div>
              </div>
              <div className="text-[12px]" style={{ color: C.muted, fontFamily: "Geist Mono, monospace" }}>
                {item.site}
              </div>
              <div className="text-right">
                <div className="text-[13px]" style={{ color: C.text, fontFamily: "Geist Mono, monospace" }}>
                  {item.stock}
                </div>
                <div
                  className="ml-auto h-1 mt-1"
                  style={{ background: C.surface2, borderRadius: 1, width: 60 }}
                >
                  <div
                    style={{
                      width: stockPct + "%",
                      background: stockPct < 30 ? "#E07566" : stockPct < 60 ? C.gold : C.green,
                      height: "100%",
                      borderRadius: 1,
                    }}
                  />
                </div>
              </div>
              <div className="text-right text-[13px]" style={{ color: C.text, fontFamily: "Geist Mono, monospace" }}>
                {item.sold}
              </div>
              <div className="text-right text-[13px]" style={{ color: C.text, fontFamily: "Geist Mono, monospace" }}>
                {item.depleted}
              </div>
              <div className="text-right">
                <div
                  className="text-[13px]"
                  style={{
                    color: Math.abs(item.varPct) > 10 ? "#E07566" : Math.abs(item.varPct) > 5 ? C.gold : C.muted,
                    fontFamily: "Geist Mono, monospace",
                  }}
                >
                  {item.variance > 0 ? "+" : ""}
                  {item.variance}
                </div>
                <div className="text-[10px]" style={{ color: C.mutedDim, fontFamily: "Geist Mono, monospace" }}>
                  {item.varPct > 0 ? "+" : ""}
                  {item.varPct.toFixed(1)}%
                </div>
              </div>
              <div className="text-right">
                {isFlag ? (
                  <Pill tone="red">Shrinkage</Pill>
                ) : item.reorder ? (
                  <Pill tone="gold">Reorder</Pill>
                ) : (
                  <Pill tone="green">OK</Pill>
                )}
              </div>
            </div>
          );
        })}
      </Card>

      {/* AI insight */}
      <Card className="p-5">
        <SectionLabel>
          <span className="flex items-center gap-2">
            <Sparkles size={11} style={{ color: C.gold }} />
            AI Insight
          </span>
        </SectionLabel>
        <div className="text-[13px]" style={{ color: C.text, fontFamily: "Geist, sans-serif", lineHeight: 1.7 }}>
          Lahore concession is showing a recurring shrinkage pattern across <span style={{ color: C.gold }}>Popcorn (Large)</span>, <span style={{ color: C.gold }}>Pepsi 22oz</span>, and <span style={{ color: C.gold }}>Nachos & Cheese</span> — all variance &gt; 8% over the last 5 days. The pattern concentrates between <span style={{ color: C.gold, fontFamily: "Geist Mono, monospace" }}>17:00–22:00</span>. Recommend reviewing the evening concession shift roster and cross-checking against POS overrides.
        </div>
      </Card>
    </div>
  );
};

// ---------- MAIN APP ----------
export default function App() {
  const [active, setActive] = useState("dashboard");
  const [site, setSite] = useState("all");

  return (
    <div
      className="flex"
      style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "Geist, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap');
        body { background: ${C.bg}; }
        * { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: ${C.bg}; }
        ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 0; }
        ::-webkit-scrollbar-thumb:hover { background: ${C.borderSoft}; }
      `}</style>

      <Sidebar active={active} setActive={setActive} site={site} setSite={setSite} />

      <div className="flex-1 flex flex-col min-w-0">
        <Header active={active} site={site} />
        <div className="flex-1 overflow-y-auto">
          {active === "dashboard" && <Dashboard site={site} />}
          {active === "ops-chat" && <OpsChat />}
          {active === "scheduling" && <Scheduling site={site} />}
          {active === "hall-audit" && <HallAudit site={site} />}
          {active === "inventory" && <InventoryAudit site={site} />}
        </div>
      </div>
    </div>
  );
}
