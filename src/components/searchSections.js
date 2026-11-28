// 2026-11-14: NEW FILE - searchable sections for the website search.
// To make something searchable, add an entry here. Search.jsx doesn't change.
//   id          unique key
//   name        shown as the result title
//   description shown under the title
//   keywords    synonyms that should also match
//   target      CSS selector to scroll to (a list is fine: first match wins)
//   top         true = scroll to the top of the page instead of a target

export const SEARCH_SECTIONS = [
  {
    id: "home",
    name: "Home",
    description: "Back to the top of the page.",
    keywords: ["welcome", "beginning", "top", "start"],
    top: true,
  },
  {
    id: "hero",
    name: "Hero",
    description: "An introduction to BetterEveryDay.",
    keywords: ["introduction", "intro", "BetterEveryDay", "product"],
    target: "#hero-heading",
  },
  {
    id: "about",
    name: "About",
    description: "What Better Every Day is and why it exists.",
    keywords: ["company", "mission", "who we are"],
    target: "#about",
  },
  {
    id: "contact",
    name: "Contact",
    description: "Email, phone and profile links.",
    keywords: ["email", "support", "feedback", "message"],
    // I haven't seen Contact.jsx. This matches #contact if it has that id,
    // otherwise the section by its class.
    target: "#contact, .contact-section",
  },

    // 2026-11-27: Features sections
  {
    id: "features",
    name: "Features",
    description: "What you can do with Better Every Day",
    keywords: ["feature", "tools"],
    target: "#features",
  },
  {
    id: "continuity",
    name: "Continuity",
    description: "Bring your data wherever you are.",
    keywords: ["sync", "offline", "account", "devices", "browsers", "data"],
    target: "#feature-continuity",
  },
  {
    id: "congruence",
    name: "Congruence",
    description:
      "The alignment of who you are, who you want to be, and what you do every day.",
    keywords: ["focus", "planning", "recharge", "workspace", "background", "appearance"],
    target: "#feature-congruence",
  },
  {
    id: "calendar",
    name: "Calendar",
    description: "Plan your day, week, month, and life.",
    keywords: ["tasks", "schedule", "checklist", "overdue", "google calendar", "notifications"],
    target: "#feature-calendar",
  },
  {
    id: "journeys",
    name: "Journeys",
    description: "Track a goal from start to completion.",
    keywords: ["journey", "goals", "progress", "block editor", "task cards", "sessions", "reminders"],
    target: "#feature-journeys",
  },
];