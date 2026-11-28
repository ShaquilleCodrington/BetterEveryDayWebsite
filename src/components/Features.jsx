// 2026-11-27: Features section. Continuity, Congruence, Calendar, Journeys

// 2026-11-27: approved copy. To add a feature, add an entry here;
// the beige / wood brown pattern continues automatically.
const FEATURES = [
  {
    id: "continuity",
    title: "Continuity",
    intro: "Bring your data wherever you are.",
    paragraphs: [
      "Your notes, tasks, and work stay connected to your account, making them accessible across devices and browsers. BetterEveryDay is designed to work offline, so you can continue working even when you don't have an internet connection.",
      "With automatic syncing, your data is kept up to date as you work. Before leaving the application or switching devices, we recommend manually syncing to verify that your latest changes have been saved and are ready wherever you go.",
    ],
  },
  {
    id: "congruence",
    title: "Congruence",
    intro:
      "The alignment of who you are, who you want to be, and what you do every day.",
    paragraphs: [
      "We brought this concept into BetterEveryDay by creating three workspace states: Focus, Planning, and Recharge. Each one changes the visual environment of your application to complement what you're doing. Focus introduces a calm blue, Planning uses an energizing orange, and Recharge creates a deep green environment.",
      "What you see can influence how you feel and how you approach your work. We want to continue exploring this relationship, giving you the ability to shape your environment and create a workspace that feels right for you. Every background is editable within Appearance settings.",
    ],
  },
  {
    id: "calendar",
    title: "Calendar",
    intro: "Plan your day, week, month, and life.",
    paragraphs: [
      "Calendar helps you organize your time and keep track of your responsibilities. Using the same task cards found throughout BetterEveryDay, you can build checklist-style goals, break work into steps, and see what needs to be done and when.",
      "Tasks keep track of when they were created, when they're due, and when they're completed. If you don't finish everything on the scheduled day, incomplete items can roll over, helping you keep track of overdue work rather than losing sight of it. As you continue, you can look back and see your progress over time.",
      "We're also working toward integrations with Google Calendar and notifications, helping you stay aware of upcoming responsibilities even when you're away from BetterEveryDay.",
    ],
  },
  {
    id: "journeys",
    title: "Journeys",
    intro: "Track a goal from start to completion.",
    paragraphs: [
      "Journeys give you a place to turn your goals into a plan and follow your progress. Using a block-based editor, you can build your journey around task cards, plan sessions, set reminders, and keep track of the progress you're making along the way.",
    ],
  },
];

export default function Features() {
  return (
    <section
      className="features-section"
      id="features"
      aria-labelledby="features-heading"
    >
      <h2 id="features-heading" className="website-h2 features-heading">
        Features
      </h2>

      {/* 2026-11-27: one full-width section per feature, stacked */}
      <div className="features-list">
        {FEATURES.map((feature) => (
          <section
            // 2026-11-27: id so search can scroll to this feature
            id={`feature-${feature.id}`}
            className="feature-block"
            key={feature.id}
            aria-labelledby={`feature-${feature.id}-heading`}
          >
            <h3 id={`feature-${feature.id}-heading`} className="website-h2">
              {feature.title}
            </h3>
            <p className="website-p feature-intro">{feature.intro}</p>
            {feature.paragraphs.map((text) => (
              <p className="website-p" key={text}>
                {text}
              </p>
            ))}
          </section>
        ))}
      </div>
    </section>
  );
}