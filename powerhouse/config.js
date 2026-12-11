// ============================================================
//  POWERHOUSE CHAMPIONS CUP 2026 · MATCH CONTROL
//  Site configuration. Uses the same Supabase project as the
//  PYS Open and Sunrise sites, in its own table (powerhouse_kv).
//  See README.md.
// ============================================================
window.SPC_CONFIG = {
  SUPABASE_URL: "https://pcevgjyeftlxznghdtdy.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjZXZnanllZnRseHpuZ2hkdGR5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU0MzI2MDQsImV4cCI6MjExMTAwODYwNH0.uVzXHZiyFloNEd4NyWdXIk1RVVnvDk_HbZrBliy5fY0",
  TABLE: "powerhouse_kv",

  // Public pages show "opens on…" until this moment (Manila time).
  // Match Control (#/control) and practice mode (?demo) work any time.
  OPEN_AT: "2026-12-13T00:00:00+08:00",

  EVENT: {
    name: "Powerhouse Champions Cup",
    title: "Powerhouse Champions Cup 2026",
    organizer: "Powerhouse Pickleball Club",
    tagline: "Where Champions Rise",
    date: "2026-12-19",                 // YYYY-MM-DD (Asia/Manila)
    dayLabel: "Saturday",
    dateLabel: "Dec 19, 2026",
    start: "08:00",
    end: "16:40",
    venue: "KingCourts",
    city: "Pampanga",
    courts: 10,
    medalCourts: "4–6",
    timezone: "Asia/Manila"
  },

  // Categories, in the order they play (first in, first out)
  CATEGORIES: [
    { code: "IMD", name: "Intermediate Men's Doubles", short: "Intermediate Men's", call: "07:15", first: "08:00", done: "13:00" },
    { code: "NMD", name: "Novice Men's Doubles", short: "Novice Men's", call: "07:15", first: "08:00", done: "13:40" },
    { code: "IXD", name: "Intermediate Mixed Doubles", short: "Intermediate Mixed", call: "09:55", first: "10:40", done: "16:20" },
    { code: "NWD", name: "Novice Women's Doubles", short: "Novice Women's", call: "10:35", first: "11:20", done: "16:00" },
    { code: "NXD", name: "Novice Mixed Doubles", short: "Novice Mixed", call: "10:55", first: "11:40", done: "16:40" }
  ],

  // How many pairs advance from each bracket to the semifinals
  ADVANCE: { IMD: 1, NMD: 1, IXD: 4, NWD: 2, NXD: 1 },

  // Sponsor strip. It stays hidden while this list is empty.
  // To add a sponsor: upload the logo next to index.html and add a line, e.g.
  //   { name: "Sponsor Name", file: "sp-sponsor-name.png" },
  // Leave "file" empty to show the name as text until the logo arrives.
  SPONSORS: [
  ]
};
