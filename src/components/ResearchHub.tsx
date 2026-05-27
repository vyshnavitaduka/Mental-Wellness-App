/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, SVGProps } from "react";
import { SURVEY_DATA, PERSONAS, COMPETITORS, AFFINITY_NOTES, CARD_SORTING } from "../data/research";
import { User, ShieldCheck, Sparkles, Filter, ChevronRight, MessageSquare, Heart, AlertCircle, PieChart, HelpCircle, ChevronDown, ChevronUp, Network, ArrowRight, ClipboardList } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const SURVEY_QUESTIONS = [
  {
    num: "Screener",
    question: "Do you experience acute workplace stress or emotional burnout, or are you currently attending/seeking therapy?",
    type: "Binary Screener Pass/Fail",
    responses: "Yes: 100% (Required for study)",
    finding: "Screened out 14 participants who logged no stress or mental wellness routine."
  },
  {
    num: "Q1",
    question: "How would you rate the general experience and onboarding speed of your prior emotional journals?",
    type: "5-point Likert Scale",
    responses: "Average: 1.8 / 5.0 (Extreme friction)",
    finding: "Traditional trackers ask too many demographic/pre-condition variables at startup."
  },
  {
    num: "Q2",
    question: "What is your primary trigger for abandoning mental health apps?",
    type: "Multiple Choice Decisive",
    responses: "Tedious manual forms (82%), Pushy monetization popups (55%)",
    finding: "Gamification layers (like leveling pets) occasionally alienate high-burnout cohorts."
  },
  {
    num: "Q3",
    question: "When are you most motivated to log your balance metrics?",
    type: "Single Choice Distribution",
    responses: "During brief evening winds (58%), Right after sharp work events (22%)",
    finding: "Requires notification systems that respect strict 'Do Not Disturb' windows."
  },
  {
    num: "Q4",
    question: "Do you experience physical stress cues alongside your psychological states?",
    type: "Multiple Choice Metrics",
    responses: "Heart rate elevations (74%), Muscle tension (68%), Poor sleep patterns (62%)",
    finding: "Indicates that mood metrics should integrate with somatic tags for therapy synthesis."
  },
  {
    num: "Q5",
    question: "Where do you want your raw entries to reside?",
    type: "Privacy Preference Score",
    responses: "100% Client-side sandbox (55%), Sync across proprietary cloud (20%)",
    finding: "Patients express deep caution about cloud models harvesting vulnerable journal data."
  },
  {
    num: "Q6",
    question: "How do you share emotional progress with your practitioner during sessions?",
    type: "Clinician Transfer Choice",
    responses: "Verbal recollection (72%), Shared physical notebooks (18%)",
    finding: "Memory decay causes severe distortion; users fail to recall baseline triggers accurately."
  },
  {
    num: "Q7",
    question: "Would you appreciate a therapist-specific clinical JSON/PDF data export option?",
    type: "Binary Expectation",
    responses: "Highly beneficial (88%), Not required (12%)",
    finding: "Shows immense whitespace for a clean export pipeline that bridges the couch and device."
  },
  {
    num: "Q8",
    question: "What text style or entry approach feels most inviting?",
    type: "Product Input Type",
    responses: "Freeform open text (52%), Bullet point check-ins (30%), Guided CBT prompts (18%)",
    finding: "The layout must provide structural prompts but keep them secondary and low-friction."
  },
  {
    num: "Q9",
    question: "How often do you desire to answer daily reminder prompts?",
    type: "Notification Frequency",
    responses: "Once a day maximum (76%), Multiple times (14%), Never (10%)",
    finding: "Confirms that over-prompting actively triggers user avoidance habits."
  },
  {
    num: "Q10",
    question: "How long should a core check-in entry session last?",
    type: "Duration Bound",
    responses: "Under 15 seconds (68%), 1 to 3 minutes (22%), More (10%)",
    finding: "A high-fidelity layout must make the primary action complete in 3 micro-taps."
  },
  {
    num: "Q11",
    question: "Which visual styles appear most grounding in low-contrast night mode?",
    type: "Style Pairing Rank",
    responses: "Natural Sage & Lavender (70%), Harsh dark monochrome (15%)",
    finding: "Supports rejecting harsh white light and high-saturation colors in favor of dusty tones."
  },
  {
    num: "Q12",
    question: "Do standard streak countdowns inspire or stress you?",
    type: "Gamification Reaction",
    responses: "Creates performance stress (65%), Motivates checklist completion (35%)",
    finding: "We must avoid alarmist streak labels in favor of optimistic positive countups."
  },
  {
    num: "Q13",
    question: "If the interface had automatic offline data security, would you write more?",
    type: "Trust Metric Agreement",
    responses: "Deeply Agree (90%), Moderately Agree (10%)",
    finding: "Clear security copy helps bypass the initial vulnerability block in journaling."
  },
  {
    num: "Q14",
    question: "What is the relationship between social media habits and mood dips?",
    type: "Correlation Matrix Finding",
    responses: "Severe negative correlation mapped (74%)",
    finding: "Establishes 'Screen Time' or 'Media usage' as a primary custom context tag."
  },
  {
    num: "Q15",
    question: "Would you trust a design that offers direct connection to emergency hotlines?",
    type: "Safety Compliance Target",
    responses: "Yes, reassuring (94%)",
    finding: "Guarantees that a modern clinical design must hold an accessible distress pathway in settings."
  }
];

export default function ResearchHub() {
  const [activePersona, setActivePersona] = useState(0);
  const [stickyFilter, setStickyFilter] = useState<string>("All");
  const [stickySearch, setStickySearch] = useState("");
  const [showSurveyQuestions, setShowSurveyQuestions] = useState(false);
  const [selectedIaBranch, setSelectedIaBranch] = useState<string>("Core Check-in");

  const surveyPainPoints = SURVEY_DATA.topPainPoints;
  const surveyDemographics = SURVEY_DATA.ageDemographics;

  const stickyCategories = ["All", "Habit", "Pain Point", "Need", "Desire"];

  const filteredStickies = AFFINITY_NOTES.filter((note) => {
    const matchesCat = stickyFilter === "All" || note.category === stickyFilter;
    const matchesSearch = note.text.toLowerCase().includes(stickySearch.toLowerCase()) || 
                          note.tags.some(t => t.toLowerCase().includes(stickySearch.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const getStickyBg = (category: string) => {
    switch (category) {
      case "Habit": return "bg-emerald-50 border-emerald-200 text-emerald-900";
      case "Pain Point": return "bg-rose-50 border-rose-200 text-rose-900";
      case "Need": return "bg-sky-50 border-sky-200 text-sky-900";
      case "Desire": return "bg-amber-50 border-amber-200 text-amber-950";
      default: return "bg-stone-50 border-stone-200 text-stone-900";
    }
  };

  const getCompetitorScoreColor = (score: number) => {
    if (score >= 4.0) return "text-emerald-600 bg-emerald-50 border-emerald-200";
    if (score >= 3.0) return "text-amber-600 bg-amber-50 border-amber-200";
    return "text-rose-600 bg-rose-50 border-rose-200";
  };

  return (
    <div className="space-y-12">
      {/* Overview Stat Blocks */}
      <div>
        <h2 className="text-3xl font-serif text-stone-900 tracking-tight mb-2">User Research Insights</h2>
        <p className="text-stone-600 max-w-3xl">
          Conducting structural surveys, open sitemap card sorts, and qualitative Zoom interviews exposed massive friction in daily habits. We synthesised 62 quantitative responses into clear opportunities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-[#FAF9F6] border border-stone-200/80 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono tracking-wider text-stone-550 uppercase">Habit Baseline</span>
            <PieChart className="w-4 h-4 text-[#7F77DD]" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-serif font-semibold text-stone-900">40%</span>
            <span className="text-xs text-stone-500">of surveyed users</span>
          </div>
          <p className="text-sm text-stone-600">
            Never track their mood despite feeling moderate to high stress, citing high friction in current options.
          </p>
        </div>

        <div className="p-6 bg-[#FAF9F6] border border-stone-200/80 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono tracking-wider text-stone-550 uppercase">Interaction Friction</span>
            <AlertCircle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-serif font-semibold text-rose-600">82%</span>
            <span className="text-xs text-stone-500">experience</span>
          </div>
          <p className="text-sm text-stone-600">
            Find existing wellness and mood grids feeling like standard homework, dropping off within 4 days.
          </p>
        </div>

        <div className="p-6 bg-[#FAF9F6] border border-stone-200/80 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono tracking-wider text-stone-550 uppercase">Privacy Safeguard</span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-4xl font-serif font-semibold text-[#5DCAA5]">55%</span>
            <span className="text-xs text-stone-500">demand</span>
          </div>
          <p className="text-sm text-stone-600">
            Complete privacy safeguards, fearing personal journal entries will leak to central cloud training models.
          </p>
        </div>
      </div>

      {/* Quantitative Survey Bar charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Survey Pain Points */}
        <div className="p-6 bg-white border border-stone-200 rounded-xl space-y-6">
          <h3 className="text-lg font-serif text-stone-900">Quantitative Survey: Primary Pain Points</h3>
          <p className="text-xs text-stone-500 font-mono">Based on 62 respondents (Multiple Choice allowed)</p>
          <div className="space-y-4">
            {surveyPainPoints.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-stone-700 max-w-[80%]">{item.point}</span>
                  <span className="text-stone-900 font-mono font-bold">{item.votePercent}%</span>
                </div>
                <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.votePercent}%` }}
                    transition={{ duration: 1, delay: idx * 0.1 }}
                    className="bg-[#5DCAA5] h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Demographics & Check-in Habit Distribution */}
        <div className="p-6 bg-white border border-stone-200 rounded-xl flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="text-lg font-serif text-stone-900">Demographic & Routine Preferences</h3>
            <p className="text-xs text-stone-500 font-mono">Age spread (18-45 range) and preferred tracking frequency</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
            <div className="space-y-3">
              <span className="text-xs font-mono text-stone-500">Age Demographics</span>
              <div className="space-y-2">
                {surveyDemographics.map((demo, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <span className="w-12 text-xs font-mono text-stone-600">{demo.range}</span>
                    <div className="flex-1 bg-stone-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#7F77DD] h-full rounded-full" style={{ width: `${demo.percentage}%` }} />
                    </div>
                    <span className="text-xs font-mono font-semibold text-stone-800">{demo.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-xs font-mono text-stone-500">Reminder Timing Preference</span>
              <div className="space-y-2">
                {SURVEY_DATA.desiredReminders.map((rem, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <span className="text-stone-600 truncate max-w-[70%]">{rem.option}</span>
                    <span className="font-mono bg-stone-100 text-stone-850 px-1.5 py-0.5 rounded font-bold">{rem.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-6 border-t border-stone-100 pt-4 flex items-center justify-between text-xs text-stone-550">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Whitespace: Quick 10s logging on Home card.
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Personas section */}
      <div className="bg-stone-50 border border-stone-250/70 rounded-2xl overflow-hidden">
        <div className="p-6 bg-[#FAF9F6] border-b border-stone-200 flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 gap-4">
          <div>
            <h3 className="text-xl font-serif text-stone-900">Target User Personas</h3>
            <p className="text-xs text-stone-500">Two distinct archetypes crafted from 8 live Zoom interviews</p>
          </div>
          <div className="flex bg-stone-200/60 p-1 rounded-lg">
            {PERSONAS.map((person, idx) => (
              <button
                key={person.id}
                onClick={() => setActivePersona(idx)}
                className={`px-4 py-1.5 rounded-md text-xs font-medium transition ${
                  activePersona === idx ? "bg-white text-stone-900 shadow-sm" : "text-stone-600 hover:text-stone-900"
                }`}
              >
                {person.name}
              </button>
            ))}
          </div>
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePersona}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Profile Card */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-full bg-stone-200 border border-stone-300 flex items-center justify-center font-serif text-2xl text-stone-700">
                    {PERSONAS[activePersona].name[0]}
                  </div>
                  <div>
                    <h4 className="text-xl font-serif text-stone-900">{PERSONAS[activePersona].name}</h4>
                    <p className="text-xs text-[#7F77DD] font-mono">{PERSONAS[activePersona].role} • Age {PERSONAS[activePersona].age}</p>
                  </div>
                </div>

                <div className="bg-white border border-stone-200 p-5 rounded-xl text-stone-700 italic text-sm leading-relaxed relative">
                  <span className="absolute top-2 left-2 text-3xl font-serif text-[#5DCAA5]/30 leading-none">“</span>
                  <p className="pl-4 pr-2">{PERSONAS[activePersona].empathyQuote}</p>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-stone-400 block">Mental Health Baseline</span>
                  <p className="text-sm text-stone-650 bg-stone-200/50 p-3 rounded-lg border border-stone-200">
                    {PERSONAS[activePersona].therapyRelationship}
                  </p>
                </div>
              </div>

              {/* Bio & Lists */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-stone-400 block mb-1">User Context</span>
                  <p className="text-sm text-stone-700 leading-relaxed">{PERSONAS[activePersona].bio}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-widest text-stone-400 block">Core Goals</span>
                    <ul className="space-y-1.5 text-xs text-stone-700 font-medium">
                      {PERSONAS[activePersona].goals.map((goal, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2Icon className="w-4 h-4 text-[#5DCAA5] shrink-0 mt-0.5" />
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-widest text-stone-400 block">Extreme Frustrations</span>
                    <ul className="space-y-1.5 text-xs text-stone-700 italic">
                      {PERSONAS[activePersona].frustrations.map((frust, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                          <span className="text-stone-600">{frust}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Competitor Grid */}
      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-serif text-stone-900">Competitor Heuristic Landscape</h3>
          <p className="text-xs text-stone-500">Mapping interface strengths and whitespace opportunities in prevailing apps</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {COMPETITORS.map((comp, idx) => (
            <div key={idx} className="bg-white border border-stone-200 rounded-xl p-5 shadow-xs flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xl">{comp.logo}</span>
                  <h4 className="text-md font-serif font-bold text-stone-900">{comp.name}</h4>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                  <div className="p-1 px-1.5 rounded border border-stone-100 flex flex-col">
                    <span className="text-stone-400">Onboarding</span>
                    <span className="font-bold text-stone-800">{comp.onboardingScore}/5</span>
                  </div>
                  <div className="p-1 px-1.5 rounded border border-stone-100 flex flex-col">
                    <span className="text-stone-400">Frictionless</span>
                    <span className="font-bold text-stone-800">{comp.frictionScore}/5</span>
                  </div>
                  <div className="p-1 px-1.5 rounded border border-stone-100 flex flex-col">
                    <span className="text-stone-400 font-xs">Insights</span>
                    <span className="font-bold text-stone-800">{comp.insightsScore}/5</span>
                  </div>
                  <div className="p-1 px-1.5 rounded border border-stone-100 flex flex-col">
                    <span className="text-stone-400">Privacy</span>
                    <span className="font-bold text-stone-800">{comp.privacyScore}/5</span>
                  </div>
                </div>
                {/* Cons & Pros */}
                <div className="space-y-2 pt-2 border-t border-stone-100">
                  <span className="text-[10px] font-mono uppercase text-rose-500 font-bold block">Key Cons / Friction</span>
                  <ul className="text-xs text-stone-605 space-y-1">
                    {comp.cons.map((c, i) => (
                      <li key={i} className="list-disc pl-1 ml-3">{c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 space-y-1.5">
                <span className="text-[10px] font-mono uppercase text-[#5DCAA5] font-bold block">Whitespace Opportunity</span>
                <p className="text-xs text-stone-600 leading-relaxed italic">{comp.whitespaceOpportunity}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DETAILED SURVEY QUESTIONNAIRE ACCORDION (15 ITEMS) */}
      <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs">
        <button
          onClick={() => setShowSurveyQuestions(!showSurveyQuestions)}
          className="w-full text-left p-6 flex justify-between items-center bg-[#FAF9F6] border-b border-stone-150 transition hover:bg-stone-50"
        >
          <div className="space-y-1">
            <span className="text-[10px] font-mono tracking-wider text-[#7F77DD] uppercase font-bold flex items-center gap-1.5ClassName">
              <ClipboardList className="w-4 h-4 text-[#7F77DD]" /> Phase 1 Deep Research Artifacts
            </span>
            <h3 className="text-xl font-serif text-stone-900">Screener Questionnaire & Likert-Scale Metrics</h3>
            <p className="text-xs text-stone-500">Exhaustive 15-question research matrix utilized across 62 active respondents</p>
          </div>
          <div className="p-2 bg-stone-200/50 rounded-full">
            {showSurveyQuestions ? (
              <ChevronUp className="w-4 h-4 text-stone-600" />
            ) : (
              <ChevronDown className="w-4 h-4 text-stone-600" />
            )}
          </div>
        </button>

        <AnimatePresence>
          {showSurveyQuestions && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="divide-y divide-stone-100 overflow-hidden"
            >
              <div className="p-6 bg-stone-50/50 text-xs text-stone-600 space-y-2">
                <p className="font-sans leading-relaxed">
                  Below lies the official clinical questionnaire mapped directly to user behavioral triggers. These targets evaluate memory retention, anxiety spikes during gamification, and absolute privacy expectations.
                </p>
                <div className="flex gap-4 font-mono text-[10px] text-stone-400">
                  <span>METRIC: 5-POINT LIKERT SCALE</span>
                  <span>•</span>
                  <span>CONFIDENCE BOUNDS: 95%</span>
                  <span>•</span>
                  <span>N = 62 ACCEPTED STATE</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 bg-stone-100/50">
                {SURVEY_QUESTIONS.map((item) => (
                  <div key={item.num} className="p-5 bg-white border border-stone-100 space-y-3 shrink-0">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] p-0.5 px-2 bg-stone-100 text-stone-500 rounded font-mono font-bold">
                        {item.num}
                      </span>
                      <span className="text-[9px] font-mono uppercase text-[#7F77DD] font-semibold">
                        {item.type}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-stone-850 leading-relaxed min-h-[32px]">{item.question}</h4>
                      <p className="text-[11px] text-[#5DCAA5] font-mono font-bold">{item.responses}</p>
                    </div>
                    <div className="text-[10px] bg-[#FAF9F6] border border-stone-150 p-2.5 rounded-lg text-stone-600 leading-relaxed italic">
                      <span className="font-mono text-[9px] font-bold text-stone-400 block not-italic uppercase mb-0.5">Synthesis Finding</span>
                      "{item.finding}"
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* PHASE 2 SYNTHESIS: CARD SORTING & INFORMATION ARCHITECTURE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Card Sorting Agreement Results */}
        <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-6 space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#5DCAA5] font-extrabold uppercase tracking-widest block">
              Maze & Optimal Workshop Results
            </span>
            <h3 className="text-2xl font-serif text-stone-900">IA Card Sorting Consensus</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              8 qualitative participants performed open card sorts sorting 16 essential features. Click on a structural domain to review constituent cards and correlation scores.
            </p>
          </div>

          <div className="space-y-3">
            {CARD_SORTING.map((group) => {
              const isSelected = selectedIaBranch === group.categoryName;
              return (
                <button
                  key={group.categoryName}
                  onClick={() => setSelectedIaBranch(group.categoryName)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between gap-2 ${
                    isSelected 
                      ? "bg-[#7F77DD]/5 border-[#7F77DD] shadow-xs" 
                      : "bg-[#FAF9F6] border-stone-200 hover:bg-stone-50"
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="font-serif font-bold text-stone-900 text-sm">
                      {group.categoryName}
                    </span>
                    <span className={`text-[10px] font-mono font-bold p-1 px-2.5 rounded-full ${
                      group.agreementRate >= 90 ? "bg-emerald-50 text-emerald-800" : "bg-sky-50 text-sky-800"
                    }`}>
                      {group.agreementRate}% Agreement rate
                    </span>
                  </div>

                  {/* Tiny horizontal line of cards summary */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {group.items.map((it) => (
                      <span key={it} className="text-[9px] bg-white border border-stone-150 p-1 px-2 rounded-md font-mono text-stone-500">
                        {it}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-4 bg-stone-50 border border-stone-200 rounded-xl flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#5DCAA5] shrink-0 mt-0.5" />
            <div className="text-[11px] text-stone-600 space-y-1 leading-normal">
              <span className="font-bold text-stone-850 block">Optimal Consensus Validated</span>
              <span>An overall grouping of 4 primary navigation nodes matches patient conceptual boundaries with elite clarity scores.</span>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Sitemap Diagram */}
        <div className="lg:col-span-7 bg-[#FAF9F6] border border-stone-200 rounded-2xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#7F77DD] font-extrabold uppercase tracking-widest block flex items-center gap-1.5">
              <Network className="w-3.5 h-3.5" /> Information Architecture
            </span>
            <h3 className="text-2xl font-serif text-stone-900">User Sitemap Flow Blueprint</h3>
            <p className="text-xs text-stone-600">
              Complete navigation map detailing the structural relationships of Onboarding steps and active subframes.
            </p>
          </div>

          {/* Graphical Sitemap Nodes Structure */}
          <div className="p-4 bg-white border border-stone-200/80 rounded-2xl space-y-3 flex-grow flex flex-col justify-center">
            
            {/* Level 0: Global Wrapper */}
            <div className="flex justify-center items-center pb-2 border-b border-stone-105 border-dashed">
              <div className="bg-[#2D2B2A] text-white font-serif p-2 px-5 rounded-lg border border-stone-950 text-center text-xs shadow-xs">
                <span className="text-[8px] font-mono opacity-60 block uppercase">Root App Entry</span>
                Mental Wellness Application Framework
              </div>
            </div>

            {/* Level 1: Key Paths */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              
              {/* Onboarding Path Box */}
              <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-2">
                <span className="text-[8px] font-mono text-amber-600 font-bold tracking-wider block uppercase">Path A: Gentle Setup Flow (Onboarding)</span>
                
                <div className="space-y-1 text-[10px] font-mono">
                  <div className="p-1 px-2 bg-white rounded border border-stone-150 flex items-center gap-1">
                    <span className="text-[8px] bg-amber-50 text-amber-700 font-bold p-0.5 rounded">S1</span>
                    <span>Slate Guard (Offline Notice)</span>
                  </div>
                  <div className="p-1 px-2 bg-white rounded border border-stone-150 flex items-center gap-1">
                    <span className="text-[8px] bg-amber-50 text-amber-700 font-bold p-0.5 rounded">S2</span>
                    <span>Clock Timing Nudge selector</span>
                  </div>
                  <div className="p-1 px-2 bg-white rounded border border-stone-150 flex items-center gap-1">
                    <span className="text-[8px] bg-amber-50 text-amber-700 font-bold p-0.5 rounded">S3</span>
                    <span>Theme / Sound preset</span>
                  </div>
                </div>
              </div>

              {/* Main Client Shell Box */}
              <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-2">
                <span className="text-[8px] font-mono text-[#7F77DD] font-bold tracking-wider block uppercase">Path B: Main Active Shell (Persistent UX Pages)</span>
                
                <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono">
                  <div className="p-1.5 bg-white rounded border border-stone-200 flex flex-col justify-between">
                    <span className="font-bold text-[#7F77DD]">1. Check-In</span>
                    <span className="text-[8px] text-stone-400 mt-0.5">Energy selector, somatic tags, diary space</span>
                  </div>
                  <div className="p-1.5 bg-white rounded border border-stone-200 flex flex-col justify-between">
                    <span className="font-bold text-[#7F77DD]">2. Insights</span>
                    <span className="text-[8px] text-stone-400 mt-0.5">Average mood trends, sleep metrics, correlation</span>
                  </div>
                  <div className="p-1.5 bg-white rounded border border-stone-200 flex flex-col justify-between">
                    <span className="font-bold text-[#7F77DD]">3. Journal</span>
                    <span className="text-[8px] text-stone-400 mt-0.5">Timeline items, filter queries, search bar</span>
                  </div>
                  <div className="p-1.5 bg-white rounded border border-stone-200 flex flex-col justify-between">
                    <span className="font-bold text-[#7F77DD]">4. Settings</span>
                    <span className="text-[8px] text-stone-400 mt-0.5">Sound chimes toggle, Portable JSON dump</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Sitemap details legend */}
            <div className="pt-2 text-[10px] text-stone-500 font-mono flex flex-wrap justify-between gap-2">
              <span className="flex items-center gap-1"><ArrowRight className="w-3 h-3 text-[#5DCAA5]" /> Standard Spring Transition</span>
              <span className="flex items-center gap-1"><ArrowRight className="w-3 h-3 text-[#7F77DD]" /> Persistent Navigation Drawer</span>
            </div>
          </div>

          <div className="text-xs text-stone-550 leading-relaxed font-sans pt-1">
            <span className="font-bold text-stone-850">Information Hierarchy Rationale: </span>
            Our sitemap completely isolates the onboarding phase from the daily loop. Returning users bypass onboarding, locking into their Check-In landing page under 0.1s to avoid choice fatigue.
          </div>
        </div>

      </div>

      {/* Interactive Affinity Mapping FigJam-style workspace */}
      <div className="p-6 bg-[#FAF9F6] border border-stone-250/85 rounded-2xl space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-xl font-serif text-stone-900">FigJam Synthesis — Voice of the User</h3>
            <p className="text-xs text-stone-500">Dynamic tagging and grouping of raw affinity notes extracted from interviews</p>
          </div>
          {/* Search bar + Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search notes / tags..."
                value={stickySearch}
                onChange={(e) => setStickySearch(e.target.value)}
                className="p-1.5 px-3 bg-white border border-stone-300 text-xs rounded-lg text-stone-800 w-44 focus:outline-none focus:border-[#7F77DD]"
              />
            </div>
            <div className="flex space-x-1.5 bg-stone-200/50 p-1 rounded-lg">
              {stickyCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setStickyFilter(cat)}
                  className={`px-2 py-1 rounded text-[10px] font-medium transition ${
                    stickyFilter === cat ? "bg-white text-stone-900 shadow-xs" : "text-stone-500 hover:text-stone-900"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Notes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence>
            {filteredStickies.map((note) => (
              <motion.div
                key={note.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`p-5 rounded-lg border-l-4 shadow-sm flex flex-col justify-between space-y-4 min-h-[160px] ${getStickyBg(
                  note.category
                )}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono tracking-wider opacity-75 uppercase">
                    <span>{note.category}</span>
                    <span>{note.source}</span>
                  </div>
                  <p className="text-xs font-medium leading-relaxed">{note.text}</p>
                </div>
                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {note.tags.map((tag, i) => (
                    <span key={i} className="text-[9px] bg-white/60 px-1.5 py-0.5 rounded-full font-mono text-stone-700">
                      #{tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="text-center text-xs text-stone-400 font-mono italic">
          Total Affinity Notes: {AFFINITY_NOTES.length} | Shown: {filteredStickies.length}
        </div>
      </div>
    </div>
  );
}

// Icon Helper
function CheckCircle2Icon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
