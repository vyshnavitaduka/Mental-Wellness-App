/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from "react";
import { JournalEntry, MoodLevel, MoodConfig } from "../types";
import { 
  Smile, Meh, Frown, Check, ArrowRight, ArrowLeft, Bell, Calendar, 
  TrendingUp, BookOpen, Settings, Search, Trash2, Heart, Download, 
  Trash, Sparkles, Volume2, ShieldCheck, Clock, UserCheck, RefreshCw,
  Wind
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Soothing mood configs
export const MOODS: MoodConfig[] = [
  { level: 1, label: "Overwhelmed", emoji: "😔", color: "#D9745B", bgLight: "bg-rose-50 border-rose-150 text-rose-900", expression: "A heavy, intense day. Be gentle with yourself." },
  { level: 2, label: "Anxious", emoji: "🥺", color: "#E59A6D", bgLight: "bg-amber-50 border-amber-150 text-amber-900", expression: "Feeling slightly unsettled. Take a quiet breath." },
  { level: 3, label: "Okay", emoji: "😐", color: "#E5C26D", bgLight: "bg-amber-50/40 border-stone-150 text-stone-850", expression: "Grounded and stable. A quiet baseline." },
  { level: 4, label: "Calm", emoji: "😌", color: "#6EBF9C", bgLight: "bg-emerald-50 border-emerald-150 text-emerald-900", expression: "Peaceful. Clear headspace, light presence." },
  { level: 5, label: "Serene", emoji: "✨", color: "#4FA895", bgLight: "bg-emerald-50 border-[#4FA895]/20 text-[#4FA895]", expression: "Radiant, restful, or deeply therapeutic." },
];

export default function DeviceMockup() {
  // Navigation states: 'onboarding' or 'app'
  const [appMode, setAppMode] = useState<"onboarding" | "app">("onboarding");
  const [onboardingStep, setOnboardingStep] = useState<number>(1);
  const [onboardReason, setOnboardReason] = useState<string>("Manage workplace stress");
  const [reminderTime, setReminderTime] = useState<string>("20:30");
  const [reminderSound, setReminderSound] = useState<string>("Soft Chime");

  // App core active tab: 'checkin', 'activities', 'insights', 'journal', 'settings'
  const [activeTab, setActiveTab] = useState<"checkin" | "activities" | "insights" | "journal" | "settings">("checkin");
  const [activeActivitySubTab, setActiveActivitySubTab] = useState<"breathe" | "garden" | "tips">("breathe");

  // Breathing simulation engine (Box Breathing: 4s Inhale, 4s Hold, 4s Exhale, 4s Rest)
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathPhase, setBreathPhase] = useState<"Inhale" | "Hold" | "Exhale" | "Rest">("Inhale");
  const [breathProgress, setBreathProgress] = useState(4); // seconds left in current phase
  const [completedBreaths, setCompletedBreaths] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isBreathing) {
      interval = setInterval(() => {
        setBreathProgress((prev) => {
          if (prev <= 1) {
            let nextPhase: "Inhale" | "Hold" | "Exhale" | "Rest" = "Hold";
            setBreathPhase((currentPhase) => {
              if (currentPhase === "Inhale") {
                nextPhase = "Hold";
                return "Hold";
              }
              if (currentPhase === "Hold") {
                nextPhase = "Exhale";
                return "Exhale";
              }
              if (currentPhase === "Exhale") {
                nextPhase = "Rest";
                return "Rest";
              }
              // Rest completed, increment completed breath count up
              setCompletedBreaths((prevCount) => prevCount + 1);
              nextPhase = "Inhale";
              return "Inhale";
            });
            return 4; // Reset phase duration
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setBreathPhase("Inhale");
      setBreathProgress(4);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isBreathing]);

  // Gratitude logs & inputs
  const [gratitudeInput, setGratitudeInput] = useState("");
  const [gratitudeLogs, setGratitudeLogs] = useState<string[]>([
    "Talking to Marcus during my afternoon lunch break",
    "Feeling the warm sun on my hands while walking outdoors",
    "Writing code that compiles on the first attempt with clean logs"
  ]);

  const [sparkleGratitude, setSparkleGratitude] = useState(false);

  const handleAddGratitude = () => {
    if (gratitudeInput.trim()) {
      setGratitudeLogs([gratitudeInput.trim(), ...gratitudeLogs]);
      setGratitudeInput("");
      setSparkleGratitude(true);
      setTimeout(() => setSparkleGratitude(false), 1200);
    }
  };

  // Affirmations Rotation
  const AFFIRMATIONS = [
    "I am worthy of peaceful rest and spacious, quiet moments.",
    "My mind is allowed to settle. I do not need to respond to every thought.",
    "I am performing at my current human baseline and that is absolutely enough.",
    "I release tomorrow's anxieties and choose to anchor myself in the present.",
    "This moment is safe, grounded, and fully mine.",
    "I breathe in quiet clarity and exhale the pressure of productivity."
  ];
  const [affirmationIndex, setAffirmationIndex] = useState(0);

  const handleNextAffirmation = () => {
    setAffirmationIndex((prev) => (prev + 1) % AFFIRMATIONS.length);
  };

  // Stress relief tips
  const [activeTipTab, setActiveTipTab] = useState<"physical" | "mental" | "acute">("physical");
  const stressTips = {
    physical: [
      { title: "5-Second Sigh", text: "Inhale fully, take an extra micro-sip of air, then release a long slow vocalized sigh." },
      { title: "Somatic Shaking", text: "Shake your wrists, hands, and shoulders vigorously for 20 seconds to disperse physical adrenaline." },
      { title: "Water Temperature Pulse", text: "Splash cold tap water on your face or wrist points to stimulate the vagus nerve instantly." }
    ],
    mental: [
      { title: "The 3x3 Grounding Matrix", text: "Name 3 textures you feel right now, 3 sounds in the distance, and 3 colors in the room." },
      { title: "Productivity Halt", text: "Place both feet flat, lay your palms down, and announce 'All things can wait for exactly two minutes.'" },
      { title: "Cognitive Shifting", text: "Name objects in alphabetical order (e.g. Apple, Book, Chair) to pull cognitive load from emotional response centers." }
    ],
    acute: [
      { title: "The 4-7-8 Deep Anchor", text: "Inhale for 4s, hold for 7s, exhale for 8s through pursed lips. Repeat twice to cease heart-hammering." },
      { title: "Safe Perimeter Assessment", text: "Directly scan the four corners of your room to physically reassure your amygdala of safe conditions." },
      { title: "Immediate Hotline Anchor", text: "If emotional flooding is unmanageable, click our distress shortcut below for direct counseling lines." }
    ]
  };

  const [showDistressModal, setShowDistressModal] = useState(false);

  // Pre-prepared historical log database (6 past logs + current ones)
  const [logs, setLogs] = useState<JournalEntry[]>([
    { id: "log-1", date: "2026-05-19", mood: 4, note: "Felt very calm after the morning yoga session. Had a highly cooperative team meeting with visual mockups.", tags: ["Morning Rest", "Therapy"], sleepHours: 7.5 },
    { id: "log-2", date: "2026-05-20", mood: 2, note: "Flickering stress ahead of the afternoon showcase. Stomache pain due to high caffeine consumption.", tags: ["Work", "Insomnia"], sleepHours: 5.8 },
    { id: "log-3", date: "2026-05-21", mood: 3, note: "Met up with Marcus Sterling. Discussed sharing PDF summaries with therapy clinicians.", tags: ["Social", "Therapy"], sleepHours: 6.5 },
    { id: "log-4", date: "2026-05-22", mood: 5, note: "Restful weekend kickoff in nature. Deeply relaxing woods tracking. Sleep quality was absolute perfection.", tags: ["Nature Rest", "Healing"], sleepHours: 8.5 },
    { id: "log-5", date: "2026-05-23", mood: 3, note: "Quiet Saturday, tidied up workspace with soft music playing. Prepped meal cards.", tags: ["Morning Rest"], sleepHours: 7.0 },
    { id: "log-6", date: "2026-05-24", mood: 4, note: "Completed Figma sitemap and 8px grid specs. Looking forward to launching the wellness workspace.", tags: ["Work", "Healing"], sleepHours: 8.0 }
  ]);

  // Current Logging Screen variables
  const [currentMood, setCurrentMood] = useState<MoodLevel | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [journalNote, setJournalNote] = useState<string>("");
  const [sleepInput, setSleepInput] = useState<number>(7);
  const [customTag, setCustomTag] = useState<string>("");

  // Interface micro-interactivity simulations
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [streakCount, setStreakCount] = useState<number>(14);

  // Journal Search & filters
  const [searchQuery, setSearchQuery] = useState("");
  const [journalFilter, setJournalFilter] = useState<string>("All"); // "All", "Good", "Challenging"
  const [selectedJournalDetail, setSelectedJournalDetail] = useState<JournalEntry | null>(null);

  // Suggested starter context tags
  const defaultContextTags = ["Work", "Nature Rest", "Therapy", "Social", "Insomnia", "Exercise", "Anxious", "Healing"];

  const handleToggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleAddCustomTag = () => {
    if (customTag.trim() && !selectedTags.includes(customTag.trim())) {
      setSelectedTags([...selectedTags, customTag.trim()]);
      setCustomTag("");
    }
  };

  // Submit current Mood Check-In
  const handleSubmitCheckin = () => {
    if (!currentMood) return;

    setIsSaving(true);
    // Simulate smart animate button morph feedback (300ms transition)
    setTimeout(() => {
      const today = new Date().toISOString().split("T")[0];
      const newEntry: JournalEntry = {
        id: `log-${Date.now()}`,
        date: today,
        mood: currentMood,
        note: journalNote || `Logged mood: ${MOODS[currentMood - 1].label}`,
        tags: selectedTags.length > 0 ? selectedTags : ["Quick Check-in"],
        sleepHours: sleepInput
      };

      // Add to local database
      setLogs([newEntry, ...logs]);
      setIsSaving(false);
      setSaveSuccess(true);
      setStreakCount(prev => prev + 1);

      // Reset state for future check-ins
      setCurrentMood(null);
      setSelectedTags([]);
      setJournalNote("");
    }, 1200);
  };

  // Delete log item
  const handleDeleteLog = (id: string) => {
    setLogs(logs.filter(log => log.id !== id));
    if (selectedJournalDetail?.id === id) {
      setSelectedJournalDetail(null);
    }
  };

  // Calculations for insights tab
  const statsAverageMood = useMemo(() => {
    if (logs.length === 0) return 0;
    const sum = logs.reduce((acc, curr) => acc + curr.mood, 0);
    return Number((sum / logs.length).toFixed(1));
  }, [logs]);

  const statsSleepMoodCorrelation = useMemo(() => {
    // Return custom summary sentence in plain english for Marcus & Elena
    const highSleepLogs = logs.filter(l => (l.sleepHours || 0) >= 7.5);
    if (highSleepLogs.length === 0) return "Sleep baseline matches weekly moods.";
    const avgHighSleepMood = highSleepLogs.reduce((acc, curr) => acc + curr.mood, 0) / highSleepLogs.length;
    return `Your mood averages ${avgHighSleepMood.toFixed(1)}/5.0 on nights with 7.5+ sleep hours, indicating strong correlation.`;
  }, [logs]);

  // Sort logs by date to render charts chronologically (last 7 days)
  const chartData = useMemo(() => {
    return [...logs]
      .slice(0, 7)
      .reverse();
  }, [logs]);

  // Dynamic filter for historical feed
  const filteredLogsList = useMemo(() => {
    return logs.filter(log => {
      const matchesSearch = log.note.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          log.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      
      if (journalFilter === "All") return matchesSearch;
      if (journalFilter === "High Mood") return matchesSearch && log.mood >= 4;
      if (journalFilter === "Challenging") return matchesSearch && log.mood <= 2;
      return matchesSearch;
    });
  }, [logs, searchQuery, journalFilter]);

  // Export database safely
  const exportDatabase = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(logs, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "mental_wellness_backup.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="flex flex-col items-center justify-center p-2">
      {/* simulated iPhone device frame wrapper */}
      <div className="relative w-[375px] h-[780px] bg-[#FAF9F4] rounded-[52px] border-[12px] border-stone-900 shadow-2xl overflow-hidden flex flex-col justify-between">
        
        {/* iPhone Top Speaker Ear Piece Notch & Status Icons */}
        <div className="absolute top-0 inset-x-0 h-9 bg-[#2D2B2A] text-white flex justify-between items-center px-8 z-50 text-[11px] font-mono select-none">
          <span>12:23</span>
          <div className="w-20 h-4 bg-stone-900 absolute left-1/2 -translate-x-1/2 rounded-b-xl" />
          <div className="flex items-center space-x-2">
            <span className="text-[9px] bg-emerald-600 px-1 rounded uppercase tracking-widest font-black text-[8px]">LOCAL</span>
            <div className="w-4 h-2.5 border border-white/80 rounded-xs relative flex items-center p-0.5">
              <div className="bg-white h-full w-3 rounded-2xs" />
            </div>
          </div>
        </div>

        {/* Dynamic Screen Content Wrapper with spacing */}
        <div className="flex-1 pt-9 pb-16 overflow-y-auto no-scrollbar bg-[#FAF9F4] flex flex-col justify-between">
          
          {/* SCREEN BUNDLE A: ONBOARDING FLOW */}
          {appMode === "onboarding" && (
            <div className="flex-1 flex flex-col justify-between p-6">
              
              {/* Onboarding step indicator dot row */}
              <div className="flex justify-between items-center text-xs text-stone-400 font-mono pt-2">
                <span>PHASE {onboardingStep} OF 4</span>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4].map(idx => (
                    <div 
                      key={idx} 
                      className={`h-1.5 rounded-full transition-all ${
                        onboardingStep === idx ? "w-4 bg-[#7F77DD]" : "w-1.5 bg-stone-200"
                      }`} 
                    />
                  ))}
                </div>
              </div>

              {/* Steps panels */}
              <div className="flex-1 flex flex-col justify-center py-6 space-y-6">
                <AnimatePresence mode="wait">
                  {onboardingStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4 text-center"
                    >
                      <div className="w-16 h-16 mx-auto bg-[#5DCAA5]/10 rounded-full flex items-center justify-center">
                        <Heart className="w-8 h-8 text-[#5DCAA5]" />
                      </div>
                      <h3 className="text-2xl font-serif text-stone-900 tracking-tight">Your Gentle Reflection Suite</h3>
                      <p className="text-xs text-stone-600 leading-relaxed max-w-[280px] mx-auto">
                        Welcome to a calm repository designed to quiet your head and document mood variations with absolute privacy.
                      </p>
                      
                      <div className="bg-[#5DCAA5]/5 p-3 rounded-xl border border-[#5DCAA5]/20 text-[10px] text-stone-701 mt-4 text-left space-y-1">
                        <span className="font-bold flex items-center gap-1 text-emerald-800">
                          <ShieldCheck className="w-3.5 h-3.5" /> 100% Privacy Guarantee
                        </span>
                        <p className="opacity-85 leading-relaxed">
                          Reflections are saved strictly inside your local device storage. No cloud tracking, advertiser links, or telemetry logs.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {onboardingStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <h3 className="text-xl font-serif text-stone-900 text-center">What is your primary wellness target?</h3>
                      <p className="text-xs text-stone-550 text-center leading-relaxed">
                        Tailoring customized journaling triggers to keep tracking friction under 10 seconds.
                      </p>

                      <div className="space-y-2 mt-4">
                        {[
                          "Manage workplace stress",
                          "Track symptoms for doctor/therapist",
                          "Express daily gratitude",
                          "Improve rest & sleep baseline"
                        ].map((reason) => (
                          <button
                            key={reason}
                            onClick={() => setOnboardReason(reason)}
                            className={`w-full text-left p-3 rounded-xl border text-xs font-medium transition flex items-center justify-between ${
                              onboardReason === reason
                                ? "bg-[#7F77DD]/10 border-[#7F77DD] text-stone-900 font-bold"
                                : "bg-white border-stone-200 text-stone-605"
                            }`}
                          >
                            <span>{reason}</span>
                            {onboardReason === reason && <Check className="w-4 h-4 text-[#7F77DD]" />}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {onboardingStep === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4 text-center"
                    >
                      <div className="w-16 h-16 mx-auto bg-[#7F77DD]/10 rounded-full flex items-center justify-center">
                        <Bell className="w-8 h-8 text-[#7F77DD]" />
                      </div>
                      <h3 className="text-xl font-serif text-stone-900">Mind if we nudge you?</h3>
                      <p className="text-xs text-stone-600 leading-relaxed max-w-[280px] mx-auto">
                        A tiny, customizable lockscreen prompt is sent once a day. Pick a soft hour for your wellness check-in.
                      </p>

                      <div className="flex flex-col items-center justify-center space-y-3 pt-3">
                        <div className="flex items-center space-x-2 bg-white p-2 px-4 rounded-xl border border-stone-200">
                          <Clock className="w-4 h-4 text-stone-400" />
                          <input 
                            type="time" 
                            value={reminderTime} 
                            onChange={(e) => setReminderTime(e.target.value)}
                            className="bg-transparent border-0 p-0 text-md font-mono text-stone-800 font-bold focus:ring-0 leading-none focus:outline-none"
                          />
                        </div>
                        
                        <div className="flex justify-center flex-wrap gap-1.5 max-w-[280px]">
                          {["Soft Chime", "Forest Rain", "Quiet Buzz"].map((sound) => (
                            <button
                              key={sound}
                              onClick={() => setReminderSound(sound)}
                              className={`text-[10px] p-1 px-3 border rounded-full font-mono transition ${
                                reminderSound === sound 
                                  ? "bg-stone-900 border-stone-950 text-white" 
                                  : "bg-white border-stone-200 text-stone-500"
                              }`}
                            >
                              🎵 {sound}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {onboardingStep === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="space-y-5 text-center py-6"
                    >
                      <div className="w-16 h-16 mx-auto bg-emerald-100 rounded-full flex items-center justify-center">
                        <Check className="w-8 h-8 text-emerald-600" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono text-[#5DCAA5] uppercase tracking-widest block font-bold">Workspace Ready</span>
                        <h3 className="text-2xl font-serif text-stone-900">Streak Initialized</h3>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed max-w-[280px] mx-auto">
                        Your custom profile is deployed offline for <span className="font-semibold text-[#7F77DD]">{onboardReason}</span>. Daily check-in is now set for <span className="font-semibold">{reminderTime}</span>.
                      </p>

                      <div className="bg-white p-3.5 border border-stone-200 rounded-2xl flex items-center justify-between text-left">
                        <div className="flex items-center space-x-2.5">
                          <div className="w-2.5 h-2.5 bg-[#5DCAA5] rounded-full animate-pulse" />
                          <div className="text-xs">
                            <span className="font-bold text-stone-850 block">Local Secure Sandboxing</span>
                            <span className="text-stone-500 text-[10px]">Starks evaluated contrast active</span>
                          </div>
                        </div>
                        <UserCheck className="w-4 h-4 text-stone-400" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Onboarding trigger buttons bar */}
              <div className="flex space-x-3 pt-4 border-t border-stone-100 text-xs">
                {onboardingStep > 1 && (
                  <button
                    onClick={() => setOnboardingStep(prev => prev - 1)}
                    className="p-3 border border-stone-200 rounded-xl bg-white text-stone-600 flex items-center gap-1 hover:bg-stone-50 transition"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                )}

                <button
                  onClick={() => {
                    if (onboardingStep < 4) {
                      setOnboardingStep(prev => prev + 1);
                    } else {
                      setAppMode("app");
                    }
                  }}
                  className="flex-1 p-3 bg-stone-900 hover:bg-stone-800 text-white font-medium rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>{onboardingStep === 4 ? "Enter Calming Space" : "Continue"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* SCREEN BUNDLE B: CALM CORE COMPANION CLIENT */}
          {appMode === "app" && (
            <div className="flex-1 flex flex-col justify-between">
              
              {/* Screen sub-pages based on activeTab */}
              <div className="flex-1 p-5 space-y-5">
                
                {/* 1. CHECK-IN SCREEN */}
                {activeTab === "checkin" && (
                  <div className="space-y-4">
                    
                    {/* Streak & Greeting Hero */}
                    <div className="flex items-center justify-between border-b border-stone-200/60 pb-3">
                      <div>
                        <span className="text-[10px] font-mono tracking-widest text-[#7F77DD] font-semibold uppercase block">DAILY REFLECTION</span>
                        <h4 className="text-xl font-serif text-stone-900 font-bold">Good afternoon, Elena</h4>
                      </div>
                      
                      {/* Interactive Streak Counter progress mapping */}
                      <div className="flex items-center space-x-1.5 bg-[#7F77DD]/5 border border-[#7F77DD]/20 p-1.5 px-3 rounded-full">
                        <Sparkles className="w-3.5 h-3.5 text-[#5DCAA5] fill-[#5DCAA5]" />
                        <span className="font-mono text-xs font-bold text-stone-850">Streak: {streakCount}d</span>
                      </div>
                    </div>

                    {/* Success affirmation layer */}
                    {saveSuccess ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-emerald-50 border border-emerald-150 p-5 rounded-2xl text-center space-y-3.5"
                      >
                        <div className="w-12 h-12 bg-emerald-105 rounded-full mx-auto flex items-center justify-center font-bold text-white text-md shadow-xs">
                          ✓
                        </div>
                        <div className="space-y-1">
                          <h5 className="font-serif font-bold text-stone-900 text-md">Thought Logged Securely</h5>
                          <p className="text-[11px] text-stone-600 leading-relaxed">
                            Beautiful job. Committing words to clean space settles emotional heartbeats.
                          </p>
                        </div>
                        <button
                          onClick={() => setSaveSuccess(false)}
                          className="bg-white border border-stone-200 text-[10px] font-medium p-1.5 px-3 rounded-lg hover:bg-stone-50 transition"
                        >
                          Log another event
                        </button>
                      </motion.div>
                    ) : (
                      <div className="space-y-4">
                        
                        {/* Interactive Mood Emotion Row */}
                        <div className="p-4 bg-white border border-stone-205 rounded-2xl space-y-2">
                          <span className="text-[11px] font-mono uppercase text-[#7F77DD] block">How is your energy right now?</span>
                          
                          <div className="flex justify-between items-center pt-2">
                            {MOODS.map((mood) => {
                              const isSelected = currentMood === mood.level;
                              return (
                                <button
                                  key={mood.level}
                                  onClick={() => setCurrentMood(mood.level)}
                                  className={`relative p-2.5 rounded-full transition-all duration-300 w-11 h-11 flex items-center justify-center text-xl select-none ${
                                    isSelected 
                                      ? "scale-115 ring-4 ring-[#7F77DD]/10 border-[#7F77DD] bg-[#7F77DD]/10 shadow" 
                                      : "bg-[#FAF9F6] border border-stone-150 hover:scale-105"
                                  }`}
                                >
                                  {mood.emoji}
                                </button>
                              );
                            })}
                          </div>

                          {currentMood && (
                            <motion.p 
                              initial={{ opacity: 0, y: 3 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-[11px] font-serif text-stone-705 italic text-center pt-1 mt-1 border-t border-stone-100"
                            >
                              "{MOODS[currentMood - 1].expression}"
                            </motion.p>
                          )}
                        </div>

                        {/* Balance tags multi picker */}
                        <div className="p-4 bg-white border border-stone-205 rounded-2xl space-y-2">
                          <span className="text-[11px] font-mono uppercase text-[#5DCAA5] block">What affected your balance?</span>
                          
                          <div className="flex flex-wrap gap-1 pt-1.5 max-h-24 overflow-y-auto pr-1">
                            {defaultContextTags.map((tag) => {
                              const isSelected = selectedTags.includes(tag);
                              return (
                                <button
                                  key={tag}
                                  onClick={() => handleToggleTag(tag)}
                                  className={`text-[10px] p-1 px-2.5 rounded-full transition border ${
                                    isSelected 
                                      ? "bg-[#5DCAA5]/15 border-[#5DCAA5] text-stone-900 font-bold" 
                                      : "bg-[#FAF9F6] border-stone-200 text-stone-500"
                                  }`}
                                >
                                  {isSelected ? "✓ " : ""}{tag}
                                </button>
                              );
                            })}
                          </div>

                          {/* Quick custom tag add */}
                          <div className="flex gap-1 pt-1">
                            <input
                              type="text"
                              placeholder="New tag..."
                              value={customTag}
                              onChange={(e) => setCustomTag(e.target.value)}
                              onKeyDown={(e) => e.key === "Enter" && handleAddCustomTag()}
                              className="flex-1 border border-stone-200 rounded-lg text-[10px] p-1 px-2.5 focus:outline-none focus:border-[#5DCAA5]"
                            />
                            <button
                              onClick={handleAddCustomTag}
                              className="bg-[#5DCAA5] hover:bg-[#5DCAA5]/90 text-stone-900 border border-[#5DCAA5] font-semibold text-[10px] px-2.5 rounded-lg active:scale-95 transition"
                            >
                              Add
                            </button>
                          </div>
                        </div>

                        {/* Reflection journal input and slider */}
                        <div className="p-4 bg-white border border-stone-205 rounded-2xl space-y-3">
                          <div className="space-y-1">
                            <span className="text-[11px] font-mono uppercase text-stone-400 block">Slight Details or diary space</span>
                            <textarea
                              placeholder="Write a tiny paragraph, dump heavy thoughts here... your words stay strictly local."
                              rows={3}
                              value={journalNote}
                              onChange={(e) => setJournalNote(e.target.value)}
                              className="w-full text-xs p-2 bg-[#FAF9F6] border border-stone-200 rounded-lg focus:outline-none focus:border-[#7F77DD] text-stone-800 leading-relaxed resize-none font-sans"
                            />
                          </div>

                          {/* Sleep slider */}
                          <div className="space-y-1 pb-1">
                            <div className="flex justify-between items-center text-[10px] font-mono text-stone-500">
                              <span>Sleep Hours</span>
                              <span className="font-bold text-stone-850 font-mono">{sleepInput} hrs</span>
                            </div>
                            <input 
                              type="range" 
                              min="4" 
                              max="12" 
                              step="0.5"
                              value={sleepInput}
                              onChange={(e) => setSleepInput(Number(e.target.value))}
                              className="w-full h-1 bg-stone-100 rounded-lg appearance-none cursor-pointer accent-[#7F77DD]"
                            />
                          </div>
                        </div>

                        {/* Save Trigger Button */}
                        <button
                          disabled={!currentMood || isSaving}
                          onClick={handleSubmitCheckin}
                          className={`w-full p-3 rounded-xl font-bold text-xs shadow-sm flex items-center justify-center gap-1.5 transition ${
                            !currentMood 
                              ? "bg-stone-100 border border-stone-200 text-stone-300 cursor-not-allowed" 
                              : "bg-[#7F77DD] hover:bg-[#6D65C9] text-white"
                          }`}
                        >
                          {isSaving ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                              <span>Securing reflections...</span>
                            </>
                          ) : (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Commit Reflection</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* 1.5. WELLNESS ACTIVITIES PRACTICE TAB */}
                {activeTab === "activities" && (
                  <div className="space-y-4">
                    <div className="border-b border-stone-200/60 pb-2 flex justify-between items-end">
                      <div>
                        <span className="text-[10px] font-mono text-[#7F77DD] uppercase tracking-widest font-bold">SOOTHING PRACTICE</span>
                        <h4 className="text-lg font-serif text-stone-900 font-bold">Self-Guided Exercises</h4>
                      </div>
                      <span className="text-[9px] font-mono bg-emerald-50 text-emerald-800 p-0.5 px-2 rounded-full border border-emerald-100">CBT Core</span>
                    </div>

                    {/* Sub Tab selection bar for breathing, gratitude, tips */}
                    <div className="flex bg-stone-200/40 p-0.5 rounded-xl text-[10px] font-mono">
                      {[
                        { id: "breathe", label: "🌬️ Breathe" },
                        { id: "garden", label: "🌱 Flourish" },
                        { id: "tips", label: "💡 Relief" }
                      ].map(subTab => (
                        <button
                          key={subTab.id}
                          onClick={() => setActiveActivitySubTab(subTab.id as "breathe" | "garden" | "tips")}
                          className={`flex-1 p-1.5 rounded-lg font-bold text-center transition ${
                            activeActivitySubTab === subTab.id ? "bg-white shadow-xs text-stone-850" : "text-stone-500 hover:text-stone-750"
                          }`}
                        >
                          {subTab.label}
                        </button>
                      ))}
                    </div>

                    {/* BREATHING COACH SUB-VIEW */}
                    {activeActivitySubTab === "breathe" && (
                      <div className="space-y-3">
                        <div className="bg-white border border-stone-200 rounded-2xl p-4 text-center space-y-4">
                          <div className="space-y-1">
                            <h5 className="font-serif font-bold text-stone-900 text-sm">4-4-4-4 Box Breathing</h5>
                            <p className="text-[10px] text-stone-500 max-w-[240px] mx-auto leading-relaxed">
                              Synchronize your breathing with the cosmic expansion cycle to restore absolute parasympathetic baseline balance.
                            </p>
                          </div>

                          {/* Pulsing visual circle container */}
                          <div className="h-40 flex items-center justify-center relative bg-[#FAF9F6] rounded-xl overflow-hidden border border-stone-150">
                            <AnimatePresence mode="popLayout">
                              <motion.div
                                key={breathPhase}
                                animate={{
                                  scale: breathPhase === "Inhale" ? 1.35 : breathPhase === "Hold" ? 1.35 : 1.0,
                                }}
                                transition={{
                                  duration: 4,
                                  ease: "easeInOut"
                                }}
                                className={`w-24 h-24 rounded-full flex flex-col justify-center items-center transition-colors duration-500 text-white shadow-md ${
                                  breathPhase === "Inhale" ? "bg-[#7F77DD]/85" :
                                  breathPhase === "Hold" ? "bg-[#5DCAA5]/85" :
                                  breathPhase === "Exhale" ? "bg-[#7F77DD]/65" : "bg-[#2D2B2A]/45"
                                }`}
                              >
                                <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-white/90">
                                  {breathPhase}
                                </span>
                                <span className="text-xl font-bold font-mono text-white">
                                  {breathProgress}s
                                </span>
                              </motion.div>
                            </AnimatePresence>

                            {/* Orbiting background hint */}
                            <div className="absolute inset-0 border border-dashed border-stone-200 rounded-xl pointer-events-none" />
                          </div>

                          {/* Quick details & triggers */}
                          <div className="flex justify-between items-center text-[10px] text-stone-500 font-mono italic px-2">
                            <span>Target: 3 deep cycles</span>
                            <span className="font-bold text-[#5DCAA5]">Cycles done: {completedBreaths}</span>
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                setIsBreathing(!isBreathing);
                                if (!isBreathing) {
                                  setCompletedBreaths(0);
                                  setBreathProgress(4);
                                }
                              }}
                              className={`flex-1 p-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                                isBreathing 
                                  ? "bg-rose-500 text-white hover:bg-rose-600" 
                                  : "bg-[#2D2B2A] text-white hover:bg-stone-800"
                              }`}
                            >
                              {isBreathing ? "Pause Guide" : "Start Box Breath"}
                            </button>
                            {(isBreathing || completedBreaths > 0) && (
                              <button
                                onClick={() => {
                                  setIsBreathing(false);
                                  setCompletedBreaths(0);
                                  setBreathPhase("Inhale");
                                  setBreathProgress(4);
                                }}
                                className="p-2.5 border border-stone-200 bg-white rounded-xl text-xs font-mono font-bold text-stone-605"
                              >
                                Reset
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex items-start gap-2 text-stone-605">
                          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <div className="text-[10px] leading-relaxed">
                            <span className="font-bold text-stone-900 block font-serif">Deep Inhalation Relief</span>
                            Simulated box breathing directly lowers heart-rate spikes, increases blood oxygen, and halts active stress spirals.
                          </div>
                        </div>
                      </div>
                    )}

                    {/* GRATITUDE GARDEN & AFFIRMATION */}
                    {activeActivitySubTab === "garden" && (
                      <div className="space-y-3.5">
                        {/* 1. Pure Positivity Card Affirmations */}
                        <div className="bg-white border border-stone-200 rounded-2xl p-4 space-y-3 relative overflow-hidden">
                          <div className="flex justify-between items-center border-b border-stone-105 pb-2">
                            <span className="text-[9px] font-mono text-[#7F77DD] uppercase font-bold flex items-center gap-1">
                              <Sparkles className="w-3 h-3 text-[#7F77DD]" /> Positive Affirmation
                            </span>
                            <span className="text-[9px] font-mono text-stone-400">Card {affirmationIndex + 1}/{AFFIRMATIONS.length}</span>
                          </div>

                          <div className="min-h-[56px] flex items-center">
                            <AnimatePresence mode="wait">
                              <motion.p
                                key={affirmationIndex}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.2 }}
                                className="text-xs text-stone-850 font-serif leading-relaxed italic block w-full text-center"
                              >
                                "{AFFIRMATIONS[affirmationIndex]}"
                              </motion.p>
                            </AnimatePresence>
                          </div>

                          <button
                            onClick={handleNextAffirmation}
                            className="w-full p-2 bg-[#FAF9F6] border border-stone-200 text-[#7F77DD] hover:bg-stone-50 rounded-xl text-[10px] font-bold transition flex items-center justify-center gap-1.5"
                          >
                            <RefreshCw className="w-3 h-3 animate-spin duration-3000" />
                            <span>Inhale Another Affirmation</span>
                          </button>
                        </div>

                        {/* 2. Live Gratitude Seed Box */}
                        <div className="bg-white border border-stone-200 rounded-2xl p-4 space-y-3">
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono text-[#5DCAA5] uppercase font-bold">Gratitude Exercise</span>
                            <h5 className="text-xs font-serif font-bold text-stone-900 leading-none">The One Good Thing Matrix</h5>
                            <p className="text-[10px] text-stone-500 leading-normal">
                              Identify one happy event or comfort today. Small seeds of appreciation retrain amygdala attention bias away from negatives.
                            </p>
                          </div>

                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              value={gratitudeInput}
                              onChange={(e) => setGratitudeInput(e.target.value)}
                              onKeyDown={(e) => e.key === "Enter" && handleAddGratitude()}
                              placeholder="e.g., Soft matcha in the warm sun..."
                              className="flex-1 bg-[#FAF9F6] border border-stone-200 rounded-xl p-2 px-3 text-xs focus:ring-1 focus:ring-[#5DCAA5] focus:outline-none"
                            />
                            <button
                              onClick={handleAddGratitude}
                              className="bg-[#5DCAA5] hover:bg-emerald-400 text-stone-900 font-semibold text-xs px-3 rounded-xl transition active:scale-95"
                            >
                              Sow
                            </button>
                          </div>

                          {/* Listed small seeds */}
                          <div className="space-y-1.5 max-h-[100px] overflow-y-auto no-scrollbar pr-1 pt-1 border-t border-stone-100">
                            <span className="text-[8px] font-mono text-stone-400 block uppercase">YOUR HISTORIC GRATITUDE SEEDS</span>
                            {gratitudeLogs.map((item, index) => (
                              <motion.div
                                key={index}
                                initial={index === 0 && sparkleGratitude ? { opacity: 0, x: -5 } : false}
                                animate={{ opacity: 1, x: 0 }}
                                className="p-2 bg-[#FAF9F6] border border-stone-100 rounded-lg text-[10px] text-stone-701 leading-relaxed italic flex items-start gap-1.5"
                              >
                                <span className="text-[10px] select-none text-amber-500 shrink-0">✨</span>
                                <span className="flex-1">"{item}"</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* QUICK STRESS RELIEF CLINICAL TIPS */}
                    {activeActivitySubTab === "tips" && (
                      <div className="space-y-3">
                        <div className="bg-white border border-stone-200 rounded-2xl p-4 space-y-3">
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono text-stone-400 uppercase tracking-wide">CLINICIAN-VALIDATED STRATEGIES</span>
                            <h5 className="text-xs font-serif font-bold text-stone-900">Immediate Relief Deck</h5>
                          </div>

                          {/* Quick sub category clickers */}
                          <div className="grid grid-cols-3 gap-1 bg-stone-100 p-0.5 rounded-lg text-[9px] font-mono">
                            {[
                              { id: "physical", label: "🤸 Somatic" },
                              { id: "mental", label: "🧠 Cognitive" },
                              { id: "acute", label: "🚨 Crisis" }
                            ].map(cat => (
                              <button
                                key={cat.id}
                                onClick={() => setActiveTipTab(cat.id as "physical" | "mental" | "acute")}
                                className={`p-1.5 rounded-md font-bold text-center transition ${
                                  activeTipTab === cat.id ? "bg-white text-stone-905 shadow-xs" : "text-stone-505"
                                }`}
                              >
                                {cat.label}
                              </button>
                            ))}
                          </div>

                          {/* Tips list */}
                          <div className="space-y-2 pt-1 min-h-[140px] overflow-y-auto max-h-[160px] no-scrollbar">
                            {stressTips[activeTipTab].map((tip, i) => (
                              <div key={i} className="p-2.5 bg-[#FAF9F6] border border-stone-150 rounded-xl space-y-1">
                                <span className="text-[10px] font-bold text-[#7F77DD] font-serif block">
                                  {i + 1}. {tip.title}
                                </span>
                                <p className="text-[10px] text-stone-605 leading-relaxed">
                                  {tip.text}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Emergency distress hotline pathway call to action */}
                        <div className="border border-stone-200 rounded-2xl overflow-hidden shadow-2xs">
                          <button
                            onClick={() => setShowDistressModal(true)}
                            className="w-full text-center p-3 bg-red-50 hover:bg-red-100/70 transition border-0 text-red-700 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 select-none"
                          >
                            🚨 Need Immediate Support? (Crisis Pathways)
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 2. INSIGHTS ANALYTICS SCREEN */}
                {activeTab === "insights" && (
                  <div className="space-y-4">
                    <div className="border-b border-stone-200/60 pb-2">
                      <span className="text-[10px] font-mono text-[#7F77DD] uppercase tracking-widest font-bold">Discovering triggers</span>
                      <h4 className="text-lg font-serif text-stone-900 font-bold">Mind Baseline report</h4>
                    </div>

                    {/* Inline vector SVG 7-day mood rating bar chart */}
                    <div className="p-4 bg-white border border-stone-200 rounded-2xl space-y-3">
                      <div className="flex justify-between items-center text-[11px] font-mono text-stone-500">
                        <span>LATEST 7-DAY BASELINE</span>
                        <span className="font-bold text-stone-800">Avg: {statsAverageMood}/5.0</span>
                      </div>
                      
                      {/* Bar chart mockup */}
                      <div className="flex justify-between items-end h-28 pt-4 pb-2 border-b border-stone-100">
                        {chartData.map((d, index) => {
                          const percentHeight = (d.mood / 5) * 100;
                          const mConfig = MOODS[d.mood - 1];
                          const logDayName = new Date(d.date).toLocaleDateString("en-US", { weekday: "short" }).slice(0, 1);
                          return (
                            <div key={d.id} className="flex flex-col items-center flex-1 space-y-1">
                              <div className="text-[9px] font-mono text-stone-400 font-bold">{d.mood}.0</div>
                              <div className="w-5 bg-stone-100 h-16 rounded-full overflow-hidden flex flex-col justify-end">
                                <motion.div
                                  initial={{ height: 0 }}
                                  animate={{ height: `${percentHeight}%` }}
                                  transition={{ duration: 0.6, delay: index * 0.05 }}
                                  style={{ backgroundColor: mConfig?.color || "#7F77DD" }}
                                  className="w-full rounded-full"
                                />
                              </div>
                              <span className="text-[10px] font-mono font-bold text-stone-600 uppercase">{logDayName}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* GitHub-style mood grid heatmap preview */}
                    <div className="p-4 bg-white border border-stone-200 rounded-2xl space-y-2">
                      <span className="text-[10px] font-mono tracking-wider text-stone-400 block uppercase">LAST 4 WEEKS METRICS</span>
                      
                      <div className="grid grid-cols-7 gap-2.5 pt-2">
                        {/* 28 blocks of heatmap with dummy mockups */}
                        {Array.from({ length: 28 }).map((_, i) => {
                          let moodIntensity = 0; // inactive
                          // Pre-assigned some values represent past entries
                          if (i === 4) moodIntensity = 4;
                          if (i === 11) moodIntensity = 2;
                          if (i === 12) moodIntensity = 5;
                          if (i === 18) moodIntensity = 3;
                          if (i === 19) moodIntensity = 5;
                          if (i === 20) moodIntensity = 4;
                          if (i === 21) moodIntensity = 3;
                          if (i === 25) moodIntensity = 2;
                          if (i === 26) moodIntensity = 4;
                          if (i === 27) moodIntensity = 3;

                          const getColor = (lvl: number) => {
                            if (lvl === 5) return "bg-[#4FA895]";
                            if (lvl === 4) return "bg-[#6EBF9C]";
                            if (lvl === 3) return "bg-[#E5C26D]";
                            if (lvl === 2) return "bg-[#E59A6D]";
                            if (lvl === 1) return "bg-[#D9745B]";
                            return "bg-stone-100/90";
                          };

                          return (
                            <div 
                              key={i} 
                              className={`w-4 h-4 rounded-xs border border-white/40 ${getColor(moodIntensity)} transition hover:scale-115`}
                              title={moodIntensity ? `Mood level: ${moodIntensity}` : "No entry"} 
                            />
                          );
                        })}
                      </div>
                      <div className="flex justify-between items-center text-[9px] text-stone-400 font-mono pt-2">
                        <span>Low Stress</span>
                        <span>High Stress</span>
                      </div>
                    </div>

                    {/* Insights correlations */}
                    <div className="p-4 bg-[#FAF9F6] border border-stone-200 rounded-2xl space-y-2">
                      <span className="text-[11px] font-mono text-[#5DCAA5] uppercase font-bold block">SOOTHING PATTERNS DETECTED</span>
                      
                      <div className="space-y-2.5 text-xs">
                        <div className="p-2.5 bg-white rounded-xl border border-stone-100">
                          <span className="font-bold text-stone-850 font-serif block">Sleep Correlation</span>
                          <p className="text-[11px] text-stone-600 mt-0.5 leading-relaxed">
                            {statsSleepMoodCorrelation}
                          </p>
                        </div>
                        <div className="p-2.5 bg-white rounded-xl border border-stone-100">
                          <span className="font-bold text-stone-850 font-serif block">Nature Rest Effect</span>
                          <p className="text-[11px] text-stone-605 mt-0.5 leading-relaxed">
                            Logging near 'Nature Rest' triggers drops reported chest tightening symptoms by 45%.
                          </p>
                        </div>
                      </div>
                    </div>

                  </div>
                )}

                {/* 3. JOURNAL LIST & GRID FEED SCREEN */}
                {activeTab === "journal" && (
                  <div className="space-y-4">
                    <div className="border-b border-stone-200/60 pb-2">
                      <span className="text-[10px] font-mono text-[#7F77DD] uppercase tracking-widest font-bold">CHRONOLOGICAL FEED</span>
                      <h4 className="text-lg font-serif text-stone-900 font-bold">Reflections Archive</h4>
                    </div>

                    {/* Search & filter buttons */}
                    <div className="space-y-2">
                      <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-2.5 text-stone-400" />
                        <input
                          type="text"
                          placeholder="Search journaling archives..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-white border border-stone-200 rounded-xl p-2 pl-9 text-xs focus:ring-1 focus:ring-[#7F77DD] focus:outline-none"
                        />
                      </div>
                      
                      {/* Filter chips */}
                      <div className="flex bg-stone-200/40 p-0.5 rounded-lg text-[10px] font-mono">
                        {["All", "High Mood", "Challenging"].map(chip => (
                          <button
                            key={chip}
                            onClick={() => setJournalFilter(chip)}
                            className={`flex-1 p-1 py-1.5 rounded-md font-bold text-center transition ${
                              journalFilter === chip ? "bg-white shadow-xs text-stone-850" : "text-stone-500"
                            }`}
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Chronological card listings */}
                    <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1 no-scrollbar pt-2">
                      {filteredLogsList.length === 0 ? (
                        <div className="text-center py-10 space-y-2">
                          <p className="text-xs text-stone-400 font-mono">No matching reflections found.</p>
                        </div>
                      ) : (
                        filteredLogsList.map((log) => {
                          const mConfig = MOODS[log.mood - 1];
                          const parsedDate = new Date(log.date).toLocaleDateString("en-US", { month: "short", day: "numeric", weekday: "short" });
                          return (
                            <div 
                              key={log.id} 
                              onClick={() => setSelectedJournalDetail(log)}
                              className="bg-white border border-stone-200 p-3.5 rounded-2xl flex flex-col justify-between space-y-2.5 cursor-pointer hover:border-stone-400 transition"
                            >
                              <div className="flex justify-between items-start">
                                <div className="space-y-0.5">
                                  <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest">{parsedDate}</span>
                                  <div className="flex items-center space-x-1.5">
                                    <span className="text-sm">{mConfig?.emoji}</span>
                                    <span className="text-xs font-serif font-bold text-stone-900">{mConfig?.label}</span>
                                  </div>
                                </div>
                                <button 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteLog(log.id);
                                  }}
                                  className="text-stone-300 hover:text-rose-500 p-1 rounded-full transition"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <p className="text-xs text-stone-650 line-clamp-2 leading-relaxed">
                                {log.note}
                              </p>

                              <div className="flex flex-wrap gap-1">
                                {log.tags.map((tag, i) => (
                                  <span key={i} className="text-[9px] bg-[#FAF9F6] border border-stone-150 px-1.5 py-0.5 rounded-md font-mono text-stone-600">
                                    #{tag}
                                  </span>
                                ))}
                                {log.sleepHours && (
                                  <span className="text-[9px] bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 rounded-md font-mono text-indigo-700">
                                    💤 {log.sleepHours}h sleep
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}

                {/* 4. SETTINGS CONFIG SCREEN */}
                {activeTab === "settings" && (
                  <div className="space-y-4">
                    <div className="border-b border-stone-200/60 pb-2">
                      <span className="text-[10px] font-mono text-[#7F77DD] uppercase tracking-widest font-bold">CLIENT PREFERENCES</span>
                      <h4 className="text-lg font-serif text-stone-900 font-bold">Settings Hub</h4>
                    </div>

                    {/* Alarm reminder config */}
                    <div className="p-4 bg-white border border-stone-200 rounded-2xl space-y-3">
                      <span className="text-[11px] font-mono uppercase text-stone-400 block font-bold">Notification Prompt</span>
                      
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-stone-605 font-medium">Daily Reflection Alarm</span>
                        <div className="flex items-center space-x-1.5 bg-stone-50 border border-stone-200 p-1 px-2.5 rounded-lg">
                          <Clock className="w-3.5 h-3.5 text-stone-400" />
                          <input 
                            type="time" 
                            value={reminderTime} 
                            onChange={(e) => setReminderTime(e.target.value)}
                            className="bg-transparent border-0 p-0 text-xs font-mono text-stone-800 font-bold w-12 text-center focus:ring-0 leading-none focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex justify-between items-center text-xs border-t border-stone-100 pt-3">
                        <span className="text-stone-605 font-medium">Alert Tone</span>
                        <select 
                          value={reminderSound}
                          onChange={(e) => setReminderSound(e.target.value)}
                          className="bg-stone-50 border border-stone-200 text-[10px] rounded p-1 font-mono text-stone-800 focus:outline-none focus:border-[#7F77DD]"
                        >
                          <option value="Soft Chime">🎵 Soft Chime</option>
                          <option value="Forest Rain">🌧️ Forest Rain</option>
                          <option value="Quiet Buzz">📳 Quiet Buzz</option>
                        </select>
                      </div>
                    </div>

                    {/* Data exports and diagnostic controls */}
                    <div className="p-4 bg-white border border-stone-200 rounded-2xl space-y-3">
                      <span className="text-[11px] font-mono uppercase text-[#7F77DD] block font-bold">Therapeutic Data Safeguards</span>
                      <p className="text-[11px] text-stone-500 leading-relaxed italic">
                        Marcus's core request: Clean JSON downloads of past clinical periods to email or print for CBT sessions.
                      </p>

                      <button
                        onClick={exportDatabase}
                        className="w-full p-2.5 border border-stone-200 hover:border-stone-400 bg-white rounded-xl text-xs font-semibold text-stone-750 flex items-center justify-center gap-1.5 transition"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Export database (JSON)</span>
                      </button>

                      <button
                        onClick={() => {
                          if (window.confirm("Do you want to restore the historical 6 entries database and reset current variables?")) {
                            setLogs(logs.slice(0, 6));
                            setStreakCount(14);
                            alert("Database logs and variables reset successfully.");
                          }
                        }}
                        className="w-full p-2 text-rose-600 hover:text-white hover:bg-rose-600/90 rounded-lg text-[10px] font-mono font-bold border border-rose-100 transition"
                      >
                        Wipe current session
                      </button>
                    </div>

                    {/* Diagnostic credentials block */}
                    <div className="bg-[#FAF9F6] border border-stone-200 p-3.5 rounded-xl space-y-1.5 text-[9px] font-mono text-stone-400 leading-relaxed text-center">
                      <span>CLIENT ENGINE // V1.04 SECURE REGION</span>
                      <span className="block italic text-stone-500">Database offline. Zero telemetry tags.</span>
                    </div>

                  </div>
                )}

              </div>

              {/* iPhone bottom dock navigation tab-bar */}
              <div className="absolute bottom-0 inset-x-0 h-16 bg-[#2D2B2A] text-white/70 border-t border-stone-850 flex justify-between items-center px-2 pb-2.5 z-55">
                <button
                  onClick={() => { setActiveTab("checkin"); setSelectedJournalDetail(null); }}
                  className={`flex flex-col items-center flex-1 space-y-0.5 ${activeTab === "checkin" ? "text-[#5DCAA5]" : "hover:text-white"}`}
                  title="Daily Mood Checkin"
                >
                  <Calendar className="w-4 h-4" />
                  <span className="text-[8px] font-bold font-sans tracking-tight">Check-in</span>
                </button>

                <button
                  onClick={() => { setActiveTab("activities"); setSelectedJournalDetail(null); }}
                  className={`flex flex-col items-center flex-1 space-y-0.5 ${activeTab === "activities" ? "text-[#5DCAA5]" : "hover:text-white"}`}
                  title="Mindfulness Practice Ground"
                >
                  <Wind className="w-4 h-4" />
                  <span className="text-[8px] font-bold font-sans tracking-tight">Practice</span>
                </button>

                <button
                  onClick={() => { setActiveTab("insights"); setSelectedJournalDetail(null); }}
                  className={`flex flex-col items-center flex-1 space-y-0.5 ${activeTab === "insights" ? "text-[#5DCAA5]" : "hover:text-white"}`}
                  title="Baseline Trends Analytics"
                >
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-[8px] font-bold font-sans tracking-tight">Insights</span>
                </button>

                <button
                  onClick={() => { setActiveTab("journal"); setSelectedJournalDetail(null); }}
                  className={`flex flex-col items-center flex-1 space-y-0.5 ${activeTab === "journal" ? "text-[#5DCAA5]" : "hover:text-white"}`}
                  title="Reflections Diary"
                >
                  <BookOpen className="w-4 h-4" />
                  <span className="text-[8px] font-bold font-sans tracking-tight">Journal</span>
                </button>

                <button
                  onClick={() => { setActiveTab("settings"); setSelectedJournalDetail(null); }}
                  className={`flex flex-col items-center flex-1 space-y-0.5 ${activeTab === "settings" ? "text-[#5DCAA5]" : "hover:text-white"}`}
                  title="Configuration Options"
                >
                  <Settings className="w-4 h-4" />
                  <span className="text-[8px] font-bold font-sans tracking-tight">Settings</span>
                </button>
              </div>

            </div>
          )}

        </div>

        {/* iPhone Interactive Card Expansion Overlay Dialog detail modal */}
        <AnimatePresence>
          {selectedJournalDetail && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-stone-900/60 flex items-center justify-center p-5 z-80"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="bg-[#FAF9F6] border border-stone-200 rounded-[32px] p-6 w-full space-y-5 text-stone-850 shadow-2xl relative max-h-[85%] overflow-y-auto"
              >
                {/* Mood circle */}
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase text-stone-400">
                      {new Date(selectedJournalDetail.date).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">{MOODS[selectedJournalDetail.mood - 1]?.emoji}</span>
                      <h4 className="text-lg font-serif font-bold text-stone-900">{MOODS[selectedJournalDetail.mood - 1]?.label} scale</h4>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedJournalDetail(null)}
                    className="w-7 h-7 bg-white border border-stone-200 rounded-full flex items-center justify-center text-xs font-bold text-stone-500 shadow-sm transition hover:scale-105"
                  >
                    ×
                  </button>
                </div>

                {/* Entry details text */}
                <p className="text-xs text-stone-750 italic leading-relaxed bg-white border border-stone-150 p-4 rounded-2xl">
                  "{selectedJournalDetail.note}"
                </p>

                {/* Stats block */}
                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-2.5 bg-white border border-stone-200 rounded-xl">
                    <span className="text-stone-400 block tracking-wider text-[8px] uppercase">Tag Count</span>
                    <span className="text-stone-800 font-bold">{selectedJournalDetail.tags.length} linked</span>
                  </div>
                  <div className="p-2.5 bg-white border border-stone-200 rounded-xl">
                    <span className="text-stone-400 block tracking-wider text-[8px] uppercase">Recorded Sleep</span>
                    <span className="text-stone-800 font-bold">{selectedJournalDetail.sleepHours || 7.0} hours</span>
                  </div>
                </div>

                {/* Tags block */}
                <div className="flex flex-wrap gap-1 pb-1">
                  {selectedJournalDetail.tags.map((tag, i) => (
                    <span key={i} className="text-[9px] bg-[#5DCAA5]/10 border border-[#5DCAA5]/15 px-2.5 py-1 rounded-full font-mono font-medium text-stone-850">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Footnote lock info */}
                <div className="flex items-center space-x-2 text-[9px] font-mono text-emerald-700 bg-emerald-50 p-2 border border-emerald-110 rounded-lg">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Encr-locked. Access restricted.</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
         
        {/* Distress Hotline Dialogue Overlay Modal */}
        <AnimatePresence>
          {showDistressModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-stone-900/60 flex items-center justify-center p-5 z-80"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="bg-[#FAF9F6] border border-stone-200 rounded-[32px] p-6 w-full space-y-5 text-stone-850 shadow-2xl relative max-h-[85%] overflow-y-auto"
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-1 text-left">
                    <span className="text-[9px] font-mono text-[#E57373] uppercase font-bold tracking-wider block">Crisis Pathway Support</span>
                    <h4 className="text-md font-serif font-black text-rose-800">Grounding Assistance</h4>
                  </div>
                  <button 
                    onClick={() => setShowDistressModal(false)}
                    className="w-7 h-7 bg-white border border-stone-200 rounded-full flex items-center justify-center text-xs font-bold text-stone-500 shadow-sm transition hover:scale-105"
                  >
                    ×
                  </button>
                </div>

                <p className="text-xs text-stone-701 text-left leading-relaxed">
                  If the current stress cycle feels completely overwhelming, or you are experiencing acute safety concerns, please reach out to dedicated counselors immediately:
                </p>

                <div className="space-y-2.5 text-left">
                  <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl space-y-1">
                    <span className="font-bold text-xs text-rose-950 block">📞 Suicide & Crisis Lifeline</span>
                    <p className="text-[10px] text-stone-605">Dial or text <span className="font-bold text-rose-900">988</span> (USA & Canada). Available 24/7/365. Free, secure, anonymous, and confidential.</p>
                  </div>

                  <div className="p-3 bg-amber-50 border border-amber-105 rounded-xl space-y-1">
                    <span className="font-bold text-xs text-amber-950 block">💬 Crisis Text Line</span>
                    <p className="text-[10px] text-stone-605">Text <span className="font-bold text-amber-950">HOME to 741741</span> to text with highly-trained volunteer crisis counselors instantly.</p>
                  </div>
                </div>

                <div className="text-[10px] text-center text-stone-400 font-mono italic">
                  This self-guided sandbox is a design case study. It does not replace professional therapy or doctors.
                </div>

                <button
                  onClick={() => setShowDistressModal(false)}
                  className="w-full p-2.5 bg-[#2D2B2A] hover:bg-stone-800 text-white text-xs font-bold rounded-xl transition shadow-xs"
                >
                  Return to Sandbox
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Home Indicator swipe pill */}
        <div className="absolute bottom-2 inset-x-0 h-1 bg-stone-900/60 w-32 mx-auto rounded-full z-50 pointer-events-none" />

      </div>

      {/* Auxiliary interactive mode controller to skip onboarding for easy reviewer checkout */}
      <div className="flex space-x-3.5 mt-4 text-xs font-mono">
        <button 
          onClick={() => { setAppMode("onboarding"); setOnboardingStep(1); }}
          className="bg-stone-105 border border-stone-250 p-1.5 px-3 rounded hover:bg-stone-200 transition text-[#7F77DD] font-bold"
        >
          🔄 Restart Onboarding View
        </button>

        <button 
          onClick={() => { setAppMode("app"); setActiveTab("checkin"); }}
          className="bg-[#5DCAA5]/15 border border-[#5DCAA5]/40 text-stone-850 font-bold p-1.5 px-3 rounded hover:bg-[#5DCAA5]/30 transition"
        >
          ⚡ Quick Skip to Home Dashboard
        </button>
      </div>
    </div>
  );
}
