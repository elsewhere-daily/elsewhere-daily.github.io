// Elsewhere — everything you might want to change without touching app code.
window.CONFIG = {
  appName: "Elsewhere",
  tagline: "One place on Earth, every day.",

  // Day 1 of the daily rotation, as a local date. Everyone sees the same place on the same day,
  // which keeps the app in sync with the daily social post. See pickToday() in app.js.
  launchDate: "2026-12-21",

  // Start each day with "Where on Earth is this?" before revealing the name.
  mysteryDefault: true,

  // Show the Discover tab with every place (great for testing; the real app may keep the daily drip).
  showDiscover: true,

  // Social links shown on the "Get the app" screen. Placeholders until you claim the handles.
  socialHandle: "@elsewhere.daily",
  tiktokUrl: "",
  instagramUrl: "",

  // The public copy of the site. Challenge links always point here, so a link sent during the
  // home-Wi-Fi test still opens for a friend somewhere else. Leave "" to link to wherever this is served.
  publicUrl: "https://elsewhere-daily.github.io/",

  // Send anonymous test events to server.py (/api/*). Only on this computer or the home Wi-Fi; never the public site.
  collectTestData: true
};
