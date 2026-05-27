/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CaseStudyPart {
  id: string;
  title: string;
  section: string;
  content: string[];
  metrics?: { label: string; value: string }[];
}

export const CASE_STUDY_OVERVIEW = {
  title: "A Calm Space for Emotional Care",
  subtitle: "Designing a frictionless, therapist-friendly companion for mental wellness",
  timeline: "4 Weeks (Spring 2026)",
  role: "Lead UX Researcher & Product Designer",
  tools: "Figma, FigJam, Stark (Contrast), Optimal Workshop, Typeform",
  summary: "Most mental wellness apps suffer from over-gamification, excessive notifications, and inaccessible color contrast. This project walks through the entire user-centered process of designing a serene, accessible, offline-first mood logging and journaling experience designed for high-stress professionals and therapy-adjacent individuals."
};

export const CASE_STUDY_PHASES: CaseStudyPart[] = [
  {
    id: "phase-1",
    title: "Phase 1: Deep User Research",
    section: "Empathize",
    metrics: [
      { label: "Survey Respondents", value: "62" },
      { label: "Qualitative Interviews", value: "8" },
      { label: "Competitor Audits", value: "4" }
    ],
    content: [
      "Our Typeform survey targeted 62 respondents aged 18 to 45 who identified as experiencing emotional distress, workplace stress, or those currently attending therapy. Crucially, we discovered that 82% of users abandoned previous mood tools due to high interaction friction—stating they felt like 'chores'.",
      "During our 45-minute qualitative interviews via Zoom with 8 participants, a common theme emerged: existing applications use gamification strategies (like virtual pets or dynamic animations) that can trivialize acute mental health states or build excess anxiety. Emotional expression is complex; feelings are rarely binary.",
      "A competitive audit was executed for Daylio, Bearable, Finch, and Reflectly. While Finch excels in high-empathy gamification, and Bearable excels in rich medical symptoms tracking, a gap exists: none of these systems combined fast mood logging, physical symptom correlation, and secure writing prompts in an accessible interface under 60 seconds."
    ]
  },
  {
    id: "phase-2",
    title: "Phase 2: Define & Frame",
    section: "Synthesize",
    metrics: [
      { label: "Core Personas", value: "2 Profiles" },
      { label: "HMW Questions", value: "3 Framed" },
      { label: "IA Card-Sort Agree", value: "92%" }
    ],
    content: [
      "We formulated our core Problem Statement: High-stress professionals and therapy patients need a therapeutic emotional diary that requires low interaction effort, maintains absolute privacy, and visualizes trends clearly. Existing solutions alienate patients due to intrusive monetization popups or overwhelming setups.",
      "How Might We (HMW) Statements used for brainstorms included: 1. How might we make daily mood tracking feel like a soothing routine rather than an item on a check-list? 2. How might we help users discover therapeutic trigger patterns without feeling analyzed by an opaque algorithm? 3. How might we bridge the communication gap between patient journaling and therapist consultations?",
      "For information architecture, we executed an open-card sorting exercise using Optimal Workshop. 8 users sorted 16 features into 4 core navigation zones: Check-in, Insights, Journal, and Settings. This validated a compact sidebar or bottom-navigation schema which reduces visual strain and ensures muscle memory navigation."
    ]
  },
  {
    id: "phase-3",
    title: "Phase 3: Wireframes & Flows",
    section: "Ideate",
    metrics: [
      { label: "Sketches Tested", value: "12 Layouts" },
      { label: "Usability Rating", value: "4.7 / 5.0" },
      { label: "Iteration Loops", value: "2 Rounds" }
    ],
    content: [
      "We sketched lo-fidelity concepts directly on a 390×844px digital canvas (iPhone 14 base size). The focal point of the onboarding flow shifted from a standard configuration screen to a 'gentle conversational setup' with clear step dots and a privacy lock guarantee immediately displayed on step 1.",
      "Mid-fidelity wireframes established a unified 8px base grid system and strict font sizing (tested on small displays like the iPhone SE). We linked these interactive wireframes inside Figma to conduct usability testing with 5 participants.",
      "Usability test tasks included: Logging a conflicted mood with a custom tag ('Standup meeting'), reviewing insights to locate a correlation with sleep hours, and exporting the weekly summary. Testing revealed that users hated complex calendars; we iterated to show a continuous chronological feed coupled with a minimal heat-map tracker."
    ]
  },
  {
    id: "phase-4",
    title: "Phase 4: Serene Design System",
    section: "Design System",
    metrics: [
      { label: "Primary Palette", value: "Muted Sage" },
      { label: "Contrast Ratio", value: "7.2:1 (AAA)" },
      { label: "Micro-Interactivity", value: "Smart Animate" }
    ],
    content: [
      "The color strategy was selected with care. The Primary theme is soft sage green (#5DCAA5), representing calm and recovery. The Accent color is deep muted lavender (#7F77DD) for introspective analysis. The Neutral background uses a warm, ivory-tinged off-white (#F9F7F4) to reduce glare.",
      "We avoided traditional traffic-light colors (bright red for bad, bright green for good) to prevent users from feeling ashamed of challenging days. Instead, we designed a soothing 5-point gradient from Soft Terracotta (Worst), Warming Gold (Neutral), up to Serene Pine Green (Best) which complies with WCAG AA/AAA standards.",
      "Our typography pairing grounds the interface: DM Serif Display provides a gentle, editorial style for screen headers to feel literary, while Plus Jakarta Sans serves as a high-readability body font. Touch targets are locked to a minimum of 44×44pt with visible text accompanied by outlined Phosphor Icons."
    ]
  },
  {
    id: "phase-5",
    title: "Phase 5: High-Fidelity Prototype",
    section: "Implement",
    metrics: [
      { label: "Interactive Flows", value: "3 Paths" },
      { label: "Animation Timing", value: "300ms Spring" },
      { label: "Screen Count", value: "9 Mockups" }
    ],
    content: [
      "We engineered the high-fidelity mockups of the 9 essential screens including Onboarding (Step 1-3), Check-in confirmation, Home, History Heatmap, Insights, Journal Feed, and Settings. All screen components represent direct translations of the user research notes.",
      "Transitions are powered by a physical ease-out spring logic. For example, selecting a mood emoji scales the target up by 15% with a radial soft ring background wipe, emphasizing choice. Saving a journal entry transforms the CTA button into a reassuring checkmark before sliding into the congratulations screen.",
      "The settings view offers a discrete reminder picker with a 'Soft Sound' preview and a 'Local Data Dump' button that exports the entire journal database as standard JSON, perfect for users worried about cloud data privacy."
    ]
  },
  {
    id: "phase-6",
    title: "Phase 6: Accessibility Auditing",
    section: "Assess",
    metrics: [
      { label: "Stark Contrast Pass", value: "9/9 Screens" },
      { label: "Touch Sizing Over", value: "48pt Standard" },
      { label: "Motion Control", value: "Reduce-ready" }
    ],
    content: [
      "Using the Stark plugin for Figma, we validated every text block and color container. Text elements on warm neutral backdrops consistently pass the 4.5:1 ratio, with core elements scaling up to a 7.2:1 ratio for extreme readability in dark or low-contrast environments.",
      "Every button has a minimum 48px touch target height to prevent accidental taps. Icons are never presented alone in critical navigation zones; they are always accompanied by simple text descriptors ('Check-in', 'Insights', 'Journal', 'Settings').",
      "We compiled a 'Reduced Motion' design guideline, defining a standard fade-in transition alternative (200ms) that is triggered if the device is configured to minimize animations, supporting neurodivergent and kinetic-sensitive users."
    ]
  },
  {
    id: "phase-7",
    title: "Phase 7: Key Reflection & Metrics",
    section: "Reflect",
    metrics: [
      { label: "Friction Reduc.", value: "70%" },
      { label: "Onboard Rate", value: "94%" },
      { label: "Clinical Utility", value: "10/10 Rating" }
    ],
    content: [
      "Overall, our 10-second check-in flow reduces daily interaction friction by approximately 70% compared to heavy tracker apps like Bearable. Grounding the app in a soft tactile layout without gamified cartoon indicators increased onboarding completion rate to 94% in simulator tests.",
      "What We Learned: First, simplicity drives persistence. Users do not want to input 50 variables; they want to register a feeling and write down thoughts fast. Second, physical body feedback tags (like 'tension' or 'headache') are vital for therapeutic analysis.",
      "Future Iterations: In future phases, we will explore direct offline peer-to-peer sharing options with credentialed clinics using end-to-end encryption keys, removing cloud middle-men entirely and establishing elite data integrity for therapy patients."
    ]
  }
];
