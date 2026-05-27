/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Persona, CompetitorAudit, AffinityNote, IA_Grouping } from "../types";

export const SURVEY_DATA = {
  totalRespondents: 62,
  ageDemographics: [
    { range: "18-24", percentage: 28 },
    { range: "25-34", percentage: 47 },
    { range: "35-45", percentage: 25 },
  ],
  habits: {
    noTracking: 40, // percentage
    occasionalJournaling: 45,
    dailyTracking: 15,
  },
  topPainPoints: [
    { point: "Felt like a chore / tedious multi-step forms", votePercent: 82 },
    { point: "Alert overload or annoying push triggers", votePercent: 68 },
    { point: "Fear of privacy leaks / emotional vulnerability in cloud", votePercent: 55 },
    { point: "Unclear insights / charts that don't help change lives", votePercent: 48 },
  ],
  desiredReminders: [
    { option: "Gentle evening reflection nudge", percentage: 58 },
    { option: "Micro-check-in morning prompt", percentage: 22 },
    { option: "Fully custom notifications", percentage: 20 },
  ],
};

export const PERSONAS: Persona[] = [
  {
    id: "persona-1",
    name: "Elena Rostova",
    tagline: "Wants emotional wellness but has zero minutes to spare.",
    age: 28,
    role: "Senior UX Consultant",
    avatarSeed: "elena",
    bio: "Elena operates in a high-stress visual design environment. Between back-to-back critiques and clients, she is feeling the onset of severe burnout. She wants to journal to manage stress but abandons existing apps after 3 days because they force her to scroll through dozens of cute stickers and icons.",
    goals: [
      "Track stress levels in less than 30 seconds daily.",
      "Receive actionable mental wellness insights, not raw databases.",
      "Maintain a clean, zen space on her lockscreen."
    ],
    frustrations: [
      "Overengineered interfaces with bright, flashing color gamuts.",
      "Anxiety-inducing streak trackers that shame her for skipping a day.",
      "Apps that feel like another chore to-do list."
    ],
    habits: [
      "Uses phone mainly for quick notifications of incoming tasks.",
      "Keeps a physical sketchbook but rarely opens it on weekdays.",
      "Frequently sets phone on Do Not Disturb."
    ],
    empathyQuote: "I want a space that feels like a warm, tactile notebook, not a gamified health checklist.",
    therapyRelationship: "Doing self-guided cognitive exercises. Needs data to map triggers before they lead to severe fatigue."
  },
  {
    id: "persona-2",
    name: "Marcus Sterling",
    tagline: "Connecting the dots between daily events and therapist visits.",
    age: 34,
    role: "Full-Stack Engineer",
    avatarSeed: "marcus",
    bio: "Marcus attends weekly psychotherapy sessions. He struggles to remember how his mood fluctuated between workshops and is forced to guess on the couch. He wants a data-rich but calm repository of emotional habits he can securely export to his therapist in a clean format.",
    goals: [
      "Securely log mood, sleep, and physical tension levels daily.",
      "Generate clear, readable PDF/text summaries of monthly habits.",
      "Identify subtle correlations (e.g., how the Wednesday standup affects sleep)."
    ],
    frustrations: [
      "Apps with locked proprietary databases that cannot easily export data.",
      "Juvenile imagery and tone that trivializes mental health.",
      "Inability to log customized physical symptoms alongside emotional moods."
    ],
    habits: [
      "Loves dark command lines and structured analytics dashboards.",
      "Checks his smartwatch metrics (slumber/activity) every morning.",
      "Practices box breathing when feeling heart rate elevations."
    ],
    empathyQuote: "My therapist asks 'How was your week?' and my mind goes blank. I need a real baseline of secure, honest data.",
    therapyRelationship: "Currently in CBT (Cognitive Behavioral Therapy). Highly motivated to share records to validate progress."
  }
];

export const COMPETITORS: CompetitorAudit[] = [
  {
    name: "Daylio",
    logo: "📅",
    onboardingScore: 3.5,
    frictionScore: 4.2, // lower is better/faster check-in? Actually, let's treat these as out of 5, higher is better
    insightsScore: 4.0,
    privacyScore: 3.0,
    cons: [
      "Presents overwhelming grids of micro-activities.",
      "Premium features feel aggressively upsold.",
      "Default red/green scales fail basic accessibility rules."
    ],
    pros: [
      "Very fast non-typing entries.",
      "Robust year-in-pixel heatmaps."
    ],
    whitespaceOpportunity: "Daylio is built for cataloging actions, not gentle reflection. We can offer a minimal layout focusing purely on calm writing prompts and symptom pairing."
  },
  {
    name: "Bearable",
    logo: "🐻",
    onboardingScore: 2.0,
    frictionScore: 1.5,
    insightsScore: 4.8,
    privacyScore: 4.0,
    cons: [
      "Extremely dense medical-grade layout which induces initial setup fatigue.",
      "Poor accessibility contrast due to micro-text grids.",
      "Takes 3-4 minutes to perform a standard track."
    ],
    pros: [
      "World-class tracking for chronic pain and complex variables."
    ],
    whitespaceOpportunity: "Our workspace cuts the setup friction by 90%: we prioritize a clean 10-second check-in with optional expansions for advanced users."
  },
  {
    name: "Finch",
    logo: "🐣",
    onboardingScore: 4.5,
    frictionScore: 3.0,
    insightsScore: 2.5,
    privacyScore: 3.8,
    cons: [
      "Excessive cute gamification may not appeal to professional or clinical users.",
      "No support for export files or sharing with therapists."
    ],
    pros: [
      "Exceptional emotional support micro-tasks with pet care loop.",
      "Very friendly tone."
    ],
    whitespaceOpportunity: "For therapy-adjacent or professional users who find pet virtual care distracting, our system provides quiet, grounded self-care."
  },
  {
    name: "Reflectly",
    logo: "✨",
    onboardingScore: 4.2,
    frictionScore: 2.8,
    insightsScore: 3.2,
    privacyScore: 2.5,
    cons: [
      "Pushes heavily for dynamic memberships via popups.",
      "Requires persistent internet connection for core features.",
      "Animations look beautiful but add friction and page waiting time."
    ],
    pros: [
      "Gives interactive conversational prompts every morning."
    ],
    whitespaceOpportunity: "An offline-first option with zero popup pressure, prioritizing a serene space that does not use dark patterns or notification trapping."
  }
];

export const AFFINITY_NOTES: AffinityNote[] = [
  { id: "note-1", category: "Habit", text: "Always logs mood at midnight right before flipping to sleep mode.", source: "Interviewee 3, 31M", tags: ["timing", "routine"] },
  { id: "note-2", category: "Pain Point", text: "Anxious of cloud storage because 'I write very private thoughts I don't want AI training sets scraping'.", source: "Interviewee 1, 26F", tags: ["privacy", "security"] },
  { id: "note-3", category: "Pain Point", text: "Extremely demotivated when apps lock basic history charts behind expensive premium walls.", source: "Survey consensus", tags: ["monetization"] },
  { id: "note-4", category: "Need", text: "Needs to select multiple emotion words (e.g., 'Anxious' and 'Excited') simultaneously because feelings are mixed.", source: "Interviewee 5, 34M", tags: ["complex moods"] },
  { id: "note-5", category: "Desire", text: "Wants a gentle prompt: 'How is your stomach doing?' since physical tension relates directly to panic attacks.", source: "Interviewee 2, 29F", tags: ["symptoms", "body connection"] },
  { id: "note-6", category: "Habit", text: "Writes full multi-paragraph essays only twice a week, but wants to press emoji daily.", source: "Survey consensus", tags: ["effort level"] },
  { id: "note-7", category: "Need", text: "Wants a quick way to copy/paste the entire week's transcript into a therapist email.", source: "Interviewee 4, 40M", tags: ["therapy", "export"] },
  { id: "note-8", category: "Desire", text: "A physical button feeling: clicking soft circles with light tactile vibration.", source: "Interviewee 3, 31M", tags: ["tactility"] }
];

export const CARD_SORTING: IA_Grouping[] = [
  {
    categoryName: "Core Check-in",
    items: ["Mood Selection Grid", "Symptom Tags Picker", "Quick Journal Text Box", "Streak Indicator Progress"],
    agreementRate: 98
  },
  {
    categoryName: "Insights & Analytics",
    items: ["7-Day Performance Graph", "Physical to Mood Correlation Map", "Filter by Tag Over Time", "Weekly Average Callouts"],
    agreementRate: 85
  },
  {
    categoryName: "Journal & History",
    items: ["Chronological Entry List", "Global Search Input field", "Interactive Calendar Heatmap", "Filtered export for Therapist"],
    agreementRate: 92
  },
  {
    categoryName: "Therapeutic Settings",
    items: ["Gentle reminder window selector", "Calm notify chime selector", "Export data format buttons", "Account absolute clearance option"],
    agreementRate: 90
  }
];
