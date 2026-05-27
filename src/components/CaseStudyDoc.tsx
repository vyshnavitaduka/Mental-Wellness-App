/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { CASE_STUDY_OVERVIEW, CASE_STUDY_PHASES } from "../data/caseStudy";
import { BookOpen, Calendar, Clock, Award, CheckCircle, ChevronRight, Star, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CaseStudyDoc() {
  const [selectedPhase, setSelectedPhase] = useState("phase-1");

  const currentPhaseData = CASE_STUDY_PHASES.find(p => p.id === selectedPhase) || CASE_STUDY_PHASES[0];

  return (
    <div className="space-y-12">
      {/* Editorial Header */}
      <div className="border-b border-stone-200 pb-8 space-y-4">
        <span className="text-xs font-mono tracking-widest text-[#7F77DD] font-semibold uppercase flex items-center gap-1.5">
          <Award className="w-4 h-4 text-[#7F77DD]" /> END-TO-END UX CASE STUDY & ARCHITECTURE
        </span>
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 leading-tight">
          {CASE_STUDY_OVERVIEW.title}
        </h1>
        <p className="text-xl text-stone-600 font-serif italic max-w-3xl">
          "{CASE_STUDY_OVERVIEW.subtitle}"
        </p>

        {/* Workspace details badge grids */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 text-xs font-mono">
          <div className="p-3 bg-[#FAF9F6] border border-stone-200 rounded-lg space-y-1">
            <span className="text-stone-400 block uppercase tracking-wider text-[9px]">Timeline</span>
            <span className="text-stone-800 font-bold flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-stone-550" /> {CASE_STUDY_OVERVIEW.timeline}
            </span>
          </div>
          <div className="p-3 bg-[#FAF9F6] border border-stone-200 rounded-lg space-y-1">
            <span className="text-stone-400 block uppercase tracking-wider text-[9px]">Designer Role</span>
            <span className="text-stone-800 font-bold flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-stone-550" /> {CASE_STUDY_OVERVIEW.role}
            </span>
          </div>
          <div className="p-3 bg-[#FAF9F6] border border-stone-200 rounded-lg space-y-1">
            <span className="text-stone-400 block uppercase tracking-wider text-[9px]">Workspace Tools</span>
            <span className="text-[#7F77DD] font-bold">{CASE_STUDY_OVERVIEW.tools}</span>
          </div>
          <div className="p-3 bg-[#FAF9F6] border border-stone-200 rounded-lg space-y-1">
            <span className="text-stone-400 block uppercase tracking-wider text-[9px]">Accessibility</span>
            <span className="text-emerald-700 font-bold flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" /> WCAG 2.1 AAA Compliant
            </span>
          </div>
        </div>
      </div>

      {/* Case Study Grid Splitter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Phase Sidenav */}
        <div className="lg:col-span-4 space-y-4">
          <div className="sticky top-6 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-stone-400 font-semibold block px-1">
              UX Process Timeline
            </span>
            <div className="bg-[#FAF9F6] border border-stone-200 rounded-xl overflow-hidden p-1.5 space-y-1">
              {CASE_STUDY_PHASES.map((phase) => (
                <button
                  key={phase.id}
                  onClick={() => setSelectedPhase(phase.id)}
                  className={`w-full text-left p-3.5 py-3 rounded-lg text-xs font-medium transition flex items-center justify-between group ${
                    selectedPhase === phase.id
                      ? "bg-white border border-stone-200 text-stone-900 shadow-xs"
                      : "text-stone-600 hover:text-stone-900 hover:bg-stone-50"
                  }`}
                >
                  <div className="space-y-0.5">
                    <span className="font-mono text-[9px] text-[#7F77DD] block uppercase tracking-wider">
                      {phase.section}
                    </span>
                    <span className="font-serif text-sm font-bold block">{phase.title.split(":")[1] || phase.title}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-stone-400 transition-transform ${
                    selectedPhase === phase.id ? "translate-x-0.5 text-[#7F77DD]" : "group-hover:translate-x-0.5"
                  }`} />
                </button>
              ))}
            </div>

            {/* Core Outcome callout */}
            <div className="p-5 border border-stone-200/80 rounded-xl bg-white space-y-2">
              <span className="text-[10px] font-mono tracking-wider text-[#5DCAA5] uppercase font-bold">Research synthesis</span>
              <h4 className="text-sm font-bold font-serif text-stone-900">The Core "How Might We" Form</h4>
              <p className="text-xs text-stone-605 italic leading-relaxed">
                "How might we make daily emotional expression feel like sensory self-care rather than a rigorous metrics checklist?"
              </p>
            </div>
          </div>
        </div>

        {/* Right main Phase Content panel with Animation */}
        <div className="lg:col-span-8 bg-white border border-stone-200 rounded-2xl p-6 md:p-8 shadow-xs min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedPhase}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              {/* Heading */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-stone-100 pb-5">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#7F77DD] font-semibold">
                    PROCESS PHASE // {currentPhaseData.section}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif text-stone-900 mt-1">
                    {currentPhaseData.title}
                  </h3>
                </div>
                {/* Micro Category Pill */}
                <span className="text-[10px] bg-stone-100 text-stone-800 p-1.5 px-3 rounded-full font-mono font-bold tracking-wide uppercase border border-stone-200">
                  {currentPhaseData.section} Phase Completed
                </span>
              </div>

              {/* Phase Metrics details */}
              {currentPhaseData.metrics && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {currentPhaseData.metrics.map((m, i) => (
                    <div key={i} className="p-4 bg-stone-50 border border-stone-150 rounded-xl text-center space-y-1">
                      <span className="text-[10px] font-mono text-stone-500 uppercase tracking-wider">{m.label}</span>
                      <p className="text-xl md:text-2xl font-serif font-bold text-stone-900">{m.value}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Editorial Text Blocks */}
              <div className="space-y-5 text-stone-705 leading-relaxed text-sm md:text-md">
                {currentPhaseData.content.map((p, idx) => (
                  <p key={idx} className="font-sans">
                    {p}
                  </p>
                ))}
              </div>

              {/* Methodology details */}
              <div className="pt-6 border-t border-stone-100">
                <span className="text-xs font-mono uppercase tracking-widest text-[#5DCAA5] font-semibold block mb-2">
                  UX Deliverable Checklist
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-605">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#5DCAA5]" />
                    <span>Affinity Map synthesised</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#5DCAA5]" />
                    <span>Keyboard navigation evaluated</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#5DCAA5]" />
                    <span>8px grid alignments verified</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#5DCAA5]" />
                    <span>Figma Interactive flow linked</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Narrative Reflection Summary card */}
      <div className="p-8 bg-stone-50 border border-stone-200 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-8 space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-[#7F77DD] font-semibold block">
            PROFESSIONAL PORTFOLIO SYNOPSIS
          </span>
          <h3 className="text-2xl font-serif text-stone-900">
            Case Study Published to Figma Community
          </h3>
          <p className="text-sm text-stone-600 leading-relaxed">
            Interested recruiters and UX reviewers can download the complete FigJam templates, 8px grid layouts, and Stark contrast evaluation matrix reports. The asset files have been structured with modular components.
          </p>
        </div>
        <div className="md:col-span-4 flex justify-end">
          <a
            href="https://figma.com/community"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#2D2B2A] hover:bg-stone-800 text-white font-medium p-3.5 px-6 rounded-xl text-xs transition shadow-sm"
          >
            <span>Figma Community Draft</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
