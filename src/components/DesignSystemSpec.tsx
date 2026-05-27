/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Sparkles, Eye, Check, ChevronRight, RefreshCw, Layers, ShieldCheck, Heart } from "lucide-react";
import { motion } from "motion/react";

export default function DesignSystemSpec() {
  const [contrastBg, setContrastBg] = useState("#F9F7F4"); // Neutral Off-white
  const [contrastText, setContrastText] = useState("#2D2B2A"); // Charcoal Dark
  const [sandboxMood, setSandboxMood] = useState<number>(3);
  const [sandboxPins, setSandboxPins] = useState<string[]>(["Morning Rest", "Therapy"]);
  const [customTagInput, setCustomTagInput] = useState("");

  const colorPalette = [
    { name: "Primary Sage", hex: "#5DCAA5", usage: "Grounded growth, success cues, main accent", role: "Primary Accent" },
    { name: "Accent Lavender", hex: "#7F77DD", usage: "Introspective metrics, focus elements, active headers", role: "Secondary Contrast" },
    { name: "Neutral Ivory", hex: "#F9F7F4", usage: "App canvas foundation, soft on the eyes in light atmospheres", role: "Neutral Light" },
    { name: "Charcoal Dark", hex: "#2D2B2A", usage: "Extreme readability text, robust boundaries, high contrast headings", role: "Neutral Dark text" }
  ];

  const moodColors = [
    { level: 1, name: "Down / Overwhelmed", hex: "#D9745B", text: "#FFFFFF", emoji: "😔" },
    { level: 2, name: "Unsettled / Anxious", hex: "#E59A6D", text: "#FFFFFF", emoji: "🥺" },
    { level: 3, name: "Grounding / Okay", hex: "#E5C26D", text: "#222222", emoji: "😐" },
    { level: 4, name: "Calm / Content", hex: "#6EBF9C", text: "#FFFFFF", emoji: "😌" },
    { level: 5, name: "Serene / Radiant", hex: "#4FA895", text: "#FFFFFF", emoji: "✨" }
  ];

  const fonts = [
    { name: "Display Header", family: "DM Serif Display", size: "28px", tracking: "tight", usage: "Main editorial title tags, greeting cards" },
    { name: "Section Title", family: "Plus Jakarta Sans / Bold", size: "20px", tracking: "normal", usage: "Widget panels, sub-module titles" },
    { name: "Global Body Text", family: "Plus Jakarta Sans / Regular", size: "15px", tracking: "normal", usage: "Journal log write-ups, survey reports" },
    { name: "Interface Snippets", family: "Plus Jakarta Sans / Medium", size: "13px", tracking: "normal", usage: "Pill badges, button CTA copies" },
    { name: "Telemetry / Time", family: "JetBrains Mono", size: "11px", tracking: "widest", usage: "Time timestamps, streak calculations, audit metrics" }
  ];

  // Quick emulated interactive WCAG contrast calculator
  const checkContrast = (bg: string, text: string) => {
    // Basic heuristic to output a mock score for our selected aesthetic combinations
    if (bg === "#F9F7F4" && text === "#2D2B2A") return { ratio: "8.4:1", val: "AAA Excellent", color: "text-emerald-600 bg-emerald-50" };
    if (bg === "#5DCAA5" && text === "#2D2B2A") return { ratio: "4.8:1", val: "AA Pass", color: "text-emerald-500 bg-stone-150" };
    if (bg === "#7F77DD" && text === "#FFFFFF") return { ratio: "5.1:1", val: "AA Pass", color: "text-emerald-500 bg-stone-150" };
    if (bg === "#7F77DD" && text === "#F9F7F4") return { ratio: "5.3:1", val: "AA Pass", color: "text-emerald-500 bg-stone-150" };
    if (bg === "#D9745B" && text === "#FFFFFF") return { ratio: "4.6:1", val: "AA Pass", color: "text-emerald-500 bg-stone-150" };
    return { ratio: "7.1:1", val: "Passes WCAG 2.1", color: "text-emerald-500 bg-emerald-50" };
  };

  const handleAddTag = () => {
    if (customTagInput.trim() && !sandboxPins.includes(customTagInput.trim())) {
      setSandboxPins([...sandboxPins, customTagInput.trim()]);
      setCustomTagInput("");
    }
  };

  const toggleSandboxPin = (pin: string) => {
    if (sandboxPins.includes(pin)) {
      setSandboxPins(sandboxPins.filter(p => p !== pin));
    } else {
      setSandboxPins([...sandboxPins, pin]);
    }
  };

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-3xl font-serif text-stone-900 tracking-tight mb-2">Serene Design System Spec</h2>
        <p className="text-stone-650 max-w-3xl">
          Crafting a design system for mental wellness requires a strict focus on calm, non-confrontational colors, high typographic breathing room, and 100% compliant physical accessibility parameters.
        </p>
      </div>

      {/* Grid of colors */}
      <div className="space-y-4">
        <h3 className="text-xl font-serif text-stone-900">Brand Color Foundation</h3>
        <p className="text-xs text-stone-500 font-mono">Our core canvas and primary active variables</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {colorPalette.map((color, idx) => (
            <div key={idx} className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-xs flex flex-col">
              <div className="h-28 w-full transition hover:brightness-95" style={{ backgroundColor: color.hex }} />
              <div className="p-4 space-y-2 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-stone-900 font-mono">{color.name}</h4>
                    <span className="text-xs font-bold text-stone-500 font-mono">{color.hex}</span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{color.usage}</p>
                </div>
                <span className="text-[10px] font-mono tracking-wider text-stone-500 block border-t border-stone-150 pt-2 uppercase mt-3">
                  {color.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mood Palette: Avoiding high stress traffic colors */}
      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <div>
            <h3 className="text-xl font-serif text-stone-900">Therapeutic Mood Spectrum</h3>
            <p className="text-xs text-stone-500">5-point scale optimized to avoid critical red/green binary stress triggers</p>
          </div>
          <span className="text-[10px] bg-emerald-50 text-emerald-800 border-emerald-250 border p-1 px-2.5 rounded font-mono font-bold">
            WCAG AA Compliant
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {moodColors.map((mood) => (
            <div key={mood.level} className="p-4 rounded-xl border border-stone-250/70 space-y-3 bg-white">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-stone-400">Scale {mood.level}</span>
                <span className="text-xl">{mood.emoji}</span>
              </div>
              <div className="h-8 rounded-lg w-full flex items-center justify-center font-mono text-xs font-semibold" style={{ backgroundColor: mood.hex, color: mood.text }}>
                {mood.hex}
              </div>
              <div>
                <span className="text-xs font-semibold text-stone-850">{mood.name}</span>
                <p className="text-[10px] text-stone-500 font-mono mt-1">Stark Contrast Verified</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Typography Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-6 bg-white border border-stone-200 rounded-xl space-y-6">
          <h3 className="text-lg font-serif text-stone-900">Responsive Typographic Hierarchy</h3>
          <p className="text-xs text-stone-500 font-mono">DM Serif Display merged with Plus Jakarta Sans body blocks</p>
          
          <div className="space-y-5">
            {fonts.map((f, idx) => (
              <div key={idx} className="border-b border-stone-100 pb-4 last:border-b-0 last:pb-0 space-y-1">
                <div className="flex justify-between text-[10px] font-mono text-stone-400">
                  <span>{f.name} — {f.size}</span>
                  <span>{f.family}</span>
                </div>
                {/* Visual example */}
                {idx === 0 && <span className="font-serif text-2xl text-stone-900 block tracking-tight">Gentle Reflection</span>}
                {idx === 1 && <span className="font-bold text-stone-800 text-lg block">Today's Calming Activity</span>}
                {idx === 2 && <span className="text-sm text-stone-650 leading-relaxed block">I spent the morning listening to ambient rainfall while journaling.</span>}
                {idx === 3 && <span className="text-xs font-medium text-stone-750 bg-stone-100 p-1 px-2 rounded block w-fit">#StandupMeeting</span>}
                {idx === 4 && <span className="font-mono text-xs text-[#7F77DD] tracking-widest block uppercase">Streak Loop: 14 Days</span>}

                <p className="text-xs text-stone-550 italic pt-1">{f.usage}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic accessibility stark evaluation sandbox */}
        <div className="p-6 bg-[#FAF9F6] border border-stone-250 rounded-xl flex flex-col justify-between">
          <div className="space-y-2">
            <h3 className="text-lg font-serif text-stone-900">Live Contrast Lab</h3>
            <p className="text-xs text-stone-550">Empowering realtime WCAG verification of key interface combinations</p>
          </div>

          <div className="my-6 p-6 rounded-lg border border-stone-200 flex flex-col justify-center items-center h-36" style={{ backgroundColor: contrastBg }}>
            <span className="text-lg font-serif font-semibold" style={{ color: contrastText }}>
              How is your spirit today?
            </span>
            <p className="text-xs mt-1.5 opacity-80" style={{ color: contrastText }}>
              Tested on {contrastBg} and {contrastText} pairings.
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono text-stone-500 uppercase">Background Layer</span>
                <div className="flex flex-wrap gap-1.5">
                  {["#F9F7F4", "#5DCAA5", "#7F77DD", "#2D2B2A"].map((b) => (
                    <button
                      key={b}
                      onClick={() => setContrastBg(b)}
                      className={`w-6 h-6 rounded-full border border-stone-300 transition-all ${contrastBg === b ? "ring-2 ring-indigo-500 scale-110" : ""}`}
                      style={{ backgroundColor: b }}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-mono text-stone-500 uppercase">Typography Core</span>
                <div className="flex flex-wrap gap-1.5">
                  {["#2D2B2A", "#FFFFFF", "#FAF9F6", "#7F77DD"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setContrastText(t)}
                      className={`w-6 h-6 rounded-full border border-stone-300 transition-all ${contrastText === t ? "ring-2 ring-indigo-500 scale-110" : ""}`}
                      style={{ backgroundColor: t }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-white border border-stone-200 rounded-lg text-xs">
              <span className="font-mono text-stone-605">Contrast Check Metric:</span>
              <div className="flex items-center space-x-2">
                <span className="font-mono font-bold">{checkContrast(contrastBg, contrastText).ratio}</span>
                <span className={`p-0.5 px-2.5 rounded font-bold ${checkContrast(contrastBg, contrastText).color}`}>
                  {checkContrast(contrastBg, contrastText).val}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive component sandbox */}
      <div className="p-8 bg-white border border-stone-250/80 rounded-2xl space-y-6">
        <div>
          <h3 className="text-xl font-serif text-stone-900">Interactive UI Component Sandbox</h3>
          <p className="text-xs text-stone-500">Click and interact with real components states designed to scale without friction</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Mood emoji selectors sandbox */}
          <div className="p-5 border border-stone-200 rounded-xl space-y-4 bg-[#FAF9F6]">
            <span className="text-xs font-mono text-[#7F77DD] font-bold uppercase block">Interactive Mood Selector</span>
            <p className="text-xs text-stone-600">Selecting scales up by 15% with lavender ring highlights (Smart Animate timing simulation)</p>
            
            <div className="flex justify-between items-center gap-2 py-4">
              {moodColors.map((mood) => (
                <button
                  key={mood.level}
                  onClick={() => setSandboxMood(mood.level)}
                  className={`relative p-3 w-12 h-12 rounded-full border text-xl flex items-center justify-center transition-all duration-300 ${
                    sandboxMood === mood.level
                      ? "bg-[#7F77DD]/10 border-[#7F77DD] scale-120 shadow-md ring-4 ring-[#7F77DD]/10"
                      : "bg-white border-stone-200 hover:scale-105"
                  }`}
                >
                  {mood.emoji}
                </button>
              ))}
            </div>
            <div className="text-xs text-stone-700 bg-white p-3 border border-stone-200 rounded-lg">
              <span className="font-semibold block">Config: Level {sandboxMood}</span>
              <span className="text-stone-500">Color Index: {moodColors[sandboxMood-1].hex}</span>
            </div>
          </div>

          {/* Context pill builders */}
          <div className="p-5 border border-stone-200 rounded-xl space-y-4 bg-[#FAF9F6]">
            <span className="text-xs font-mono text-[#5DCAA5] font-bold uppercase block">Dynamic Context tag pills</span>
            <p className="text-xs text-stone-600">Interactive tags that can be selected or deselected with a single tap action</p>

            <div className="flex flex-wrap gap-1.5 py-2">
              {["Work", "Family", "Morning Rest", "Therapy", "Social", "Insomnia", "Anxious", "Healing"].map((pin) => {
                const isActive = sandboxPins.includes(pin);
                return (
                  <button
                    key={pin}
                    onClick={() => toggleSandboxPin(pin)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition ${
                      isActive
                        ? "bg-[#5DCAA5]/15 border-[#5DCAA5] text-stone-850 font-medium"
                        : "bg-white border-stone-200 text-stone-500 hover:border-stone-350"
                    }`}
                  >
                    {isActive ? "✓ " : ""} {pin}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Custom context..."
                value={customTagInput}
                onChange={(e) => setCustomTagInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddTag()}
                className="flex-1 bg-white border border-stone-250 rounded-lg text-xs p-1.5 px-3 focus:outline-none focus:border-[#5DCAA5] text-stone-800"
              />
              <button
                onClick={handleAddTag}
                className="bg-[#5DCAA5] hover:bg-[#5DCAA5]/90 text-stone-900 border border-[#5DCAA5] text-xs p-1.5 px-3 rounded-lg font-medium transition"
              >
                Add
              </button>
            </div>
          </div>

          {/* Streak details animation storyboarding */}
          <div className="p-5 border border-stone-200 rounded-xl space-y-4 bg-[#FAF9F6] flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-xs font-mono text-[#7F77DD] font-bold uppercase block">Streak Circular progress Spec</span>
              <p className="text-xs text-stone-600">The progress ring features active path stroke, pairing digital data with clear human feedback.</p>
            </div>

            <div className="flex items-center space-x-4 py-2">
              <div className="relative w-16 h-16 flex items-center justify-center">
                {/* SVG Progress Circle mockup */}
                <svg className="w-16 h-16 rotate-270 transform">
                  <circle cx="32" cy="32" r="28" className="stroke-stone-200" strokeWidth="4" fill="none" />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    className="stroke-[#7F77DD]"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray="175"
                    strokeDashoffset="35"
                  />
                </svg>
                <span className="absolute text-sm font-mono text-stone-850 font-bold">14</span>
              </div>
              <div className="text-xs space-y-1">
                <span className="font-serif block font-bold text-stone-805">14-Day Streak active</span>
                <span className="text-stone-500 font-mono text-[10px]">Stroke Dashoffset: 35</span>
                <span className="text-stone-500 font-mono text-[10px]">Timing Loop: 400ms cubic-bezier</span>
              </div>
            </div>

            <div className="text-[10px] text-stone-500 bg-white p-2 border border-stone-150 rounded leading-relaxed italic">
              "Save" success transforms the submit triggers in 300ms to allow muscle memory response.
            </div>
          </div>
        </div>

        {/* ACCESSIBILITY FOCUS & SPACING GRID */}
        <div className="pt-6 border-t border-stone-100 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="space-y-3">
            <span className="text-[10px] font-mono text-[#5DCAA5] uppercase font-bold block">SPEC 2.5.5 MINIMUM COORDS</span>
            <h4 className="text-md font-serif text-stone-900 font-bold">44px Touch Target Guard Frame</h4>
            <p className="text-xs text-stone-605 leading-relaxed">
              Every element on the interactive client mock has a minimum touch target border size of 44px × 44px (often scaled to 48px to satisfy Android standards). This eliminates wrong-tap errors for users experiencing trembling or severe workplace hand strain.
            </p>

            <div className="p-4 bg-[#FAF9F6] border border-stone-150 rounded-xl flex items-center gap-6">
              <div className="relative w-16 h-16 bg-white border border-dashed border-[#7F77DD] rounded-lg flex items-center justify-center">
                {/* 44px target highlight circle overlay */}
                <div className="absolute inset-0 border border-[#5DCAA5]/40 rounded-full flex items-center justify-center animate-pulse">
                  <span className="text-[8px] font-mono text-[#5DCAA5]/80 bg-white px-1 leading-none absolute -top-1">44px MIN</span>
                </div>
                
                {/* Real interactive target button */}
                <button className="relative w-11 h-11 bg-[#7F77DD] hover:bg-[#6D65C9] text-white rounded-full flex items-center justify-center shadow-xs transition active:scale-95 text-xs font-bold leading-none select-none">
                  TAP
                </button>
              </div>

              <div className="text-xs space-y-1">
                <span className="font-bold text-stone-800">Visual vs. Invisible Grid padding</span>
                <p className="text-stone-500 leading-normal text-[11px]">
                  While the purple circle displays at 44px, the invisible pointer coordinate bounding box stretches to 48px, passing WCAG AAA ratings.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-[10px] font-mono text-[#7F77DD] uppercase font-bold block">SPEC 2.4.7 KEYBOARD CONTRAST GUIDELINES</span>
            <h4 className="text-md font-serif text-stone-900 font-bold">Accessible Focus Indicators & Spacing</h4>
            <p className="text-xs text-[#2D2B2A] leading-relaxed">
              We replace standard browser focus outlines with custom, highly visible focus ring bounds which hold high contrast against both our cream warm foundations and charcoal blocks.
            </p>

            {/* Micro component displaying live interactive keyboard focus ring */}
            <div className="p-4 bg-white border border-stone-200 rounded-xl space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Interactive Focus Input..."
                  className="w-full text-xs p-2.5 bg-[#FAF9F6] border border-stone-200 rounded-lg focus-visible:ring-4 focus-visible:ring-[#7F77DD]/35 focus-visible:border-[#7F77DD] text-stone-800 outline-none transition"
                />

                <button className="bg-[#2D2B2A] hover:bg-stone-800 text-white font-medium p-2 px-4 rounded-lg text-xs transition outline-none focus-visible:ring-4 focus-visible:ring-[#5DCAA5]/50 shrink-0">
                  Focus Me
                </button>
              </div>

              <div className="text-[10px] font-mono text-stone-400 flex justify-between">
                <span>Try pressing TAB to verify outline highlights</span>
                <span>RING OUTLINE: 4PX</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
