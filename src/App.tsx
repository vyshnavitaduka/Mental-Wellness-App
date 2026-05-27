/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import DeviceMockup from "./components/DeviceMockup";
import ResearchHub from "./components/ResearchHub";
import DesignSystemSpec from "./components/DesignSystemSpec";
import CaseStudyDoc from "./components/CaseStudyDoc";
import { 
  Sparkles, Layers, BookOpen, ShieldCheck, Heart, 
  HelpCircle, ChevronRight, UserCheck, Accessibility, CheckCircle2 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type ActiveModule = "prototype" | "research" | "system" | "study";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveModule>("prototype");

  return (
    <div className="min-h-screen bg-[#F6F5F2] text-stone-900 font-sans selection:bg-[#7F77DD]/20 selection:text-[#7F77DD] flex flex-col justify-between">
      
      {/* Editorial Navigation Top Header */}
      <header className="sticky top-0 bg-[#F6F5F2]/90 backdrop-blur-md z-45 border-b border-stone-250/70 p-4 px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="p-1 px-2.5 bg-[#7F77DD]/10 border border-[#7F77DD]/20 rounded-md text-[10px] font-mono font-bold text-[#7F77DD] uppercase tracking-wider">
              UX Portfolio Blueprint
            </span>
            <span className="flex items-center gap-1.5 text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 p-0.5 px-2 rounded-full font-semibold font-mono">
              <Accessibility className="w-3.5 h-3.5 text-emerald-600" /> WCAG PASS
            </span>
          </div>
          <h1 className="text-xl md:text-2xl font-serif text-stone-950 font-bold tracking-tight">
            Mental Wellness App — End-to-End Design
          </h1>
        </div>

        {/* Cohesive design workspace selectors */}
        <div className="flex bg-stone-250/60 p-1 rounded-xl self-stretch md:self-auto overflow-x-auto no-scrollbar max-w-full">
          {[
            { id: "prototype", label: "Interactive Prototype", icon: Sparkles },
            { id: "research", label: "User Research & FigJam", icon: Layers },
            { id: "system", label: "Visual Design System", icon: Accessibility },
            { id: "study", label: "Case Study Paper", icon: BookOpen }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as ActiveModule)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                  isActive 
                    ? "bg-white text-stone-900 shadow-sm" 
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#7F77DD]" : "text-stone-500"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Sandbox Interactive Workspace Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-6 md:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {/* 1. DUAL-PANE PROTOTYPE TAB PANEL */}
            {activeTab === "prototype" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                
                {/* Left Pane: device frame simulation container */}
                <div className="lg:col-span-5 flex justify-center">
                  <DeviceMockup />
                </div>

                {/* Right Pane: Interactive Walkthrough helper */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs font-mono text-[#7F77DD] font-extrabold uppercase tracking-widest block">
                      interactive guide & testing spec
                    </span>
                    <h2 className="text-3xl font-serif text-stone-950 tracking-tight">
                      Figma High-Fidelity Prototype Lab
                    </h2>
                    <p className="text-stone-650 leading-relaxed text-sm">
                      Our high-fidelity prototype provides a fully active sandbox environment implementing client-side storage trackers. Use the phone on the left to verify calm UI states, WCAG accessible contrast ratios, and interactive checks.
                    </p>
                  </div>

                  {/* Flow walkthrough notes with interactive checkmark dots */}
                  <div className="bg-white border border-stone-250/70 p-6 rounded-2xl space-y-5 shadow-xs">
                    <h3 className="text-md font-serif text-stone-900">Flow Testing Walkthrough Checklist</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3 text-xs leading-relaxed">
                        <div className="p-1 bg-[#5DCAA5]/10 rounded-full shrink-0">
                          <CheckCircle2 className="w-4 h-4 text-[#5DCAA5]" />
                        </div>
                        <div>
                          <span className="font-bold text-stone-850 block">Step 1: Calm Onboarding Friction Tests</span>
                          <p className="text-stone-600 mt-0.5">
                            Progress through the 4 setup cards. Pay attention to the instant privacy locks and the tactile timing of notifications configurations, designed to eliminate cold setup drops.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3 text-xs leading-relaxed">
                        <div className="p-1 bg-[#5DCAA5]/10 rounded-full shrink-0">
                          <CheckCircle2 className="w-4 h-4 text-[#5DCAA5]" />
                        </div>
                        <div>
                          <span className="font-bold text-stone-850 block">Step 2: Micro-Interaction Check-In</span>
                          <p className="text-stone-600 mt-0.5">
                            Choose an emotional scale (😔 to ✨). Detail your thoughts in the text block or click Context pill tags. Click 'Commit Reflection' to save the entry and increase your streak metrics!
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3 text-xs leading-relaxed">
                        <div className="p-1 bg-[#5DCAA5]/10 rounded-full shrink-0">
                          <CheckCircle2 className="w-4 h-4 text-[#5DCAA5]" />
                        </div>
                        <div>
                          <span className="font-bold text-stone-850 block">Step 3: Discover Trigger Trends</span>
                          <p className="text-stone-600 mt-0.5">
                            Visit the 'Insights' tab to view a beautiful vector-rendered 7-day mood chart showing mood patterns. Tapping logs updates average sleep benchmarks, demonstrating CBT correlations in plain english.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3 text-xs leading-relaxed">
                        <div className="p-1 bg-[#5DCAA5]/10 rounded-full shrink-0">
                          <CheckCircle2 className="w-4 h-4 text-[#5DCAA5]" />
                        </div>
                        <div>
                          <span className="font-bold text-stone-850 block">Step 4: Clinical export for Therapy</span>
                          <p className="text-stone-600 mt-0.5">
                            Hop to 'Journal' to search or filter past lists. Skip to the 'Settings' tab to export the offline logs directly into clean portable JSON arrays, protecting data ownership.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Accessibility Spec highlight banner */}
                  <div className="bg-[#FAF9F6] border border-stone-200 p-5 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-[#7F77DD]/10 rounded-xl">
                        <Accessibility className="w-5 h-5 text-[#7F77DD]" />
                      </div>
                      <div className="text-xs">
                        <span className="font-bold text-stone-850 block">Accessibility Guideline 2.5.5 Satisfied</span>
                        <span className="text-stone-500 leading-normal block">All custom UI emoticons hold minimum 44px active touch coordinates.</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-stone-400 font-mono hidden sm:inline">AAA RATING</span>
                  </div>
                </div>
              </div>
            )}

            {/* 2. RESEARCH TAB CONTENT */}
            {activeTab === "research" && <ResearchHub />}

            {/* 3. DESIGN SYSTEM SPEC CONTENT */}
            {activeTab === "system" && <DesignSystemSpec />}

            {/* 4. CASE STUDY REPORT CONTENT */}
            {activeTab === "study" && <CaseStudyDoc />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Soothing Footer Credits Block */}
      <footer className="bg-[#2D2B2A] text-stone-400 border-t border-stone-800 p-8 px-6 md:px-12 text-xs text-center space-y-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="space-y-1 text-center md:text-left">
            <p className="text-white font-serif font-bold text-sm">
              Mental Wellness Design Hub
            </p>
            <p className="opacity-80">
              An End-to-End UX/UI Framework from Survey Hypotheses through Interactive Prototypes.
            </p>
          </div>

          <div className="space-y-1 text-center md:text-right">
            <p className="font-bold text-white">
              Vyshnavi Taduka — Lead UX Researcher
            </p>
            <p className="text-stone-400">
              Contact: <a href="mailto:vyshnavitaduka@gmail.com" className="hover:text-emerald-400 underline transition">vyshnavitaduka@gmail.com</a>
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-stone-800/80 max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 font-mono text-[10px] opacity-75">
          <span>PROJECT TIMELINE: MAY 2026</span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> SECURE LOCAL CLIENT SANDBOX INTEGRITY
          </span>
          <span>© 2026 PORTFOLIO BLUEPRINT</span>
        </div>
      </footer>
      
    </div>
  );
}
