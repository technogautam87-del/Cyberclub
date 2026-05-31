/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Video, Clapperboard, Sparkles, Mic, Megaphone, 
  Download, Layers, Sliders, Check, Trash2, RotateCcw, 
  HelpCircle, ChevronRight, Eye, Link, Youtube
} from "lucide-react";
import { usePortfolio } from "../PortfolioContext";

export default function DigitalContentCreators() {
  const { blocks } = usePortfolio();
  const blockData = blocks.find((b) => b.id === "content")!;
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null);

  // Live Auto-Media Player States
  const [mediaUrl, setMediaUrl] = useState("https://www.youtube.com/watch?v=S0Xnyh-QYnI"); // NCERT-style general cyber awareness template
  const [errorMessage, setErrorMessage] = useState("");
  const [embedUrl, setEmbedUrl] = useState("https://www.youtube.com/embed/S0Xnyh-QYnI");
  const [isDrive, setIsDrive] = useState(false);

  const processUrl = (inputUrl: string) => {
    setMediaUrl(inputUrl);
    setErrorMessage("");

    if (!inputUrl.trim()) {
      setEmbedUrl("");
      setIsDrive(false);
      return;
    }

    // Try YouTube match
    const ytReg = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/|youtube\.com\/shorts\/)([^"&?\/\s]{11})/;
    const ytMatch = inputUrl.match(ytReg);

    if (ytMatch && ytMatch[1]) {
      setEmbedUrl(`https://www.youtube.com/embed/${ytMatch[1]}?autoplay=0&rel=0`);
      setIsDrive(false);
      return;
    }

    // Try Google Drive match
    const driveReg = /\/file\/d\/([a-zA-Z0-9_-]{25,55})/;
    const driveRegAlt = /[?&]id=([a-zA-Z0-9_-]{25,55})/;
    const driveMatch = inputUrl.match(driveReg) || inputUrl.match(driveRegAlt);

    if (driveMatch && driveMatch[1]) {
      setEmbedUrl(`https://drive.google.com/file/d/${driveMatch[1]}/preview`);
      setIsDrive(true);
      return;
    }

    // If it's already an embeddable site or standard url
    if (inputUrl.includes("embed") || inputUrl.includes("preview")) {
      setEmbedUrl(inputUrl);
      setIsDrive(inputUrl.includes("drive.google.com"));
      return;
    }

    // Fallback default loading
    setEmbedUrl(inputUrl);
    setIsDrive(false);
    setErrorMessage("संकेत: कृपया सटीक यूट्यूब 'Watch/Shorts' URL या गूगल ड्राइव का 'Anyone with the link' व्यूअर लिंक पेस्ट करें ताकि बिना किसी त्रुटि के एम्बेड लोड हो सके।");
  };

  // Poster Maker State
  const [heading, setHeading] = useState("CYBER CITIZENSHIP");
  const [subheading, setSubheading] = useState("PM SHRI VIDYALAYA CLUB");
  const [bgStyle, setBgStyle] = useState("gradient-hot"); // gradient-hot, cyber-punk, dark-quantum
  const [crtEffect, setCrtEffect] = useState(true);
  const [glowingBorder, setGlowingBorder] = useState(true);
  const [selectedStamps, setSelectedStamps] = useState<string[]>(["CREATIVE_CADET"]);

  const textStyles = [
    { id: "font-sans", name: "Modern Sans" },
    { id: "font-display", name: "Space Grotesk" },
    { id: "font-mono", name: "JetBrains Mono" },
  ];
  const [fontStyle, setFontStyle] = useState("font-display");

  const templates = [
    {
      title: "CYBER CITIZENSHIP",
      subtitle: "PM SHRI VIDYALAYA CLUB",
      bg: "gradient-hot",
      font: "font-display",
    },
    {
      title: "TECH EXPO 2026",
      subtitle: "CREATIVE LABS GATEWAY",
      bg: "cyber-punk",
      font: "font-display",
    },
    {
      title: "SECURE THE CODE",
      subtitle: "DEFEND YOUR DIGITAL IDENTITY",
      bg: "dark-quantum",
      font: "font-mono",
    }
  ];

  const applyTemplate = (t: typeof templates[0]) => {
    setHeading(t.title);
    setSubheading(t.subtitle);
    setBgStyle(t.bg);
    setFontStyle(t.font);
  };

  const toggleStamp = (stampId: string) => {
    if (selectedStamps.includes(stampId)) {
      setSelectedStamps(selectedStamps.filter((s) => s !== stampId));
    } else {
      if (selectedStamps.length < 3) {
        setSelectedStamps([...selectedStamps, stampId]);
      }
    }
  };

  const getBgClass = () => {
    switch (bgStyle) {
      case "gradient-hot":
        return "bg-gradient-to-br from-pink-600 via-purple-600 to-indigo-800";
      case "cyber-punk":
        return "bg-gradient-to-tr from-pink-500 via-rose-500 to-amber-400";
      case "dark-quantum":
        return "bg-gradient-to-bl from-slate-900 via-pink-900 to-gray-900";
      default:
        return "bg-gradient-to-br from-pink-600 to-purple-800";
    }
  };

  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const simulateDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
    }, 4000);
  };

  return (
    <section id="section-content" className="relative p-6 md:p-10 border-b border-white/[0.06] cyber-dots">
      <div className="absolute top-0 right-10 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header Banner */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-lg glow-pink">
            <Video className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs font-mono font-semibold tracking-wider text-pink-400 uppercase">Block 01 // Creative Engine</span>
            <h2 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-300 to-purple-400">
              {blockData.title}
            </h2>
          </div>
        </div>
        <p className="text-gray-400 text-base max-w-3xl font-sans mt-2">
          {blockData.tagline}
        </p>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Activity Selection List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
            <h3 className="text-lg font-display font-medium text-pink-300">Club Activities Checklist</h3>
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">// Click to inspect specs</span>
          </div>
          
          <div className="grid grid-cols-1 gap-3">
            {blockData.activities.map((act) => {
              const Icon = act.id === "c1" ? Clapperboard : act.id === "c2" ? Sparkles : act.id === "c3" ? Mic : Megaphone;
              return (
                <motion.div
                  key={act.id}
                  layoutId={`content-act-${act.id}`}
                  onClick={() => setSelectedActivity(selectedActivity === act.id ? null : act.id)}
                  whileHover={{ scale: 1.01, x: 4 }}
                  className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    selectedActivity === act.id
                      ? "bg-pink-950/20 border-pink-500/60 glow-pink"
                      : "bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex gap-3">
                    <div className={`p-2.5 rounded-lg h-fit ${selectedActivity === act.id ? "bg-pink-500/20 text-pink-400" : "bg-white/[0.04] text-gray-400"}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-gray-200">{act.title}</h4>
                      <p className="text-xs text-gray-400 mt-1 line-clamp-1">{act.desc}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-pink-500/10 text-pink-400 border border-pink-500/20">
                      {act.badge}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono border ${
                      act.difficulty === "Advanced" 
                        ? "bg-red-500/10 text-red-400 border-red-500/20"
                        : act.difficulty === "Intermediate"
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    }`}>
                      {act.difficulty}
                    </span>
                    <ChevronRight className={`w-4 h-4 text-gray-500 transition-transform ${selectedActivity === act.id ? "rotate-90 text-pink-400" : ""}`} />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Activity Detail Card */}
          <AnimatePresence mode="wait">
            {selectedActivity && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="p-5 rounded-xl bg-gradient-to-b from-pink-950/10 to-transparent border border-pink-500/20 relative"
              >
                <button 
                  onClick={() => setSelectedActivity(null)}
                  className="absolute top-3 right-3 text-gray-400 hover:text-white text-xs font-mono "
                >
                  × Close
                </button>
                <div className="flex items-center gap-2 mb-2 text-pink-400 font-mono text-xs">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Interactive Activity Guide</span>
                </div>
                <h5 className="text-base font-display font-bold text-gray-200 mb-1">
                  {blockData.activities.find(a => a.id === selectedActivity)?.title}
                </h5>
                <p className="text-gray-400 text-sm leading-relaxed mb-3">
                  {blockData.activities.find(a => a.id === selectedActivity)?.desc}
                </p>
                
                {/* Specific activity recommendations */}
                <div className="bg-black/40 border border-white/[0.04] p-3 rounded-lg text-xs space-y-2">
                  <div className="text-gray-300 font-mono font-semibold uppercase tracking-widest text-[10px]">What we learn & build:</div>
                  <ul className="list-disc pl-4 space-y-1 text-gray-400">
                    {selectedActivity === "c1" && (
                      <>
                        <li>Video pacing, sequence cuts, & multi-cam syncing.</li>
                        <li>Export ratios optimized for dynamic viewing (9:16 Shorts & 16:9 standard).</li>
                        <li>Safe sound library integration with CC attribute compliance.</li>
                      </>
                    )}
                    {selectedActivity === "c2" && (
                      <>
                        <li>Contrast modeling & modern high-impact font balancing.</li>
                        <li>Raster vs. Vector calculations for non-lossy scaling layout.</li>
                        <li>Designing interactive club logos with smart modern colors.</li>
                      </>
                    )}
                    {selectedActivity === "c3" && (
                      <>
                        <li>Vocal modulation, high-pass filtration, & dynamic noise gating.</li>
                        <li>Constructing immersive storytelling plots with distinct soundscapes.</li>
                        <li>School community publication standard metrics.</li>
                      </>
                    )}
                    {selectedActivity === "c4" && (
                      <>
                        <li>Viral hook formulations & safe digital citizenship humor.</li>
                        <li>Copyright fair-use doctrines and respectful community parodies.</li>
                        <li>Noticeboard layout analytics & content lifecycle.</li>
                      </>
                    )}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Poster Canvas Playground */}
        <div className="flex flex-col border border-white/[0.06] bg-black/40 rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-pink-400" />
              <h3 className="text-base font-display font-medium text-pink-100">Live Poster & Vlog Cover Studio</h3>
            </div>
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Workspace v1.0</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            {/* Editor Controls */}
            <div className="md:col-span-5 space-y-4 text-xs">
              {/* Heading */}
              <div>
                <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Heading Text</label>
                <input
                  type="text"
                  maxLength={25}
                  value={heading}
                  onChange={(e) => setHeading(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-pink-500 outline-none rounded px-2.5 py-1.5 text-gray-200 text-xs font-mono"
                />
              </div>

              {/* Subheading */}
              <div>
                <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Sub-heading</label>
                <input
                  type="text"
                  maxLength={30}
                  value={subheading}
                  onChange={(e) => setSubheading(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-pink-500 outline-none rounded px-2.5 py-1.5 text-gray-200 text-xs font-mono"
                />
              </div>

              {/* Font Picker */}
              <div>
                <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Font Family</label>
                <div className="grid grid-cols-3 gap-1">
                  {textStyles.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setFontStyle(style.id)}
                      className={`py-1 text-[10px] rounded border font-mono transition-colors ${
                        fontStyle === style.id
                          ? "bg-pink-500/20 border-pink-500 text-pink-300 font-semibold"
                          : "bg-white/[0.02] border-white/[0.06] text-gray-400 hover:text-white"
                      }`}
                    >
                      {style.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Preset Palette */}
              <div>
                <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Background Gradient</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setBgStyle("gradient-hot")}
                    className={`w-6 h-6 rounded-full bg-gradient-to-r from-pink-500 to-indigo-700 border-2 ${bgStyle === "gradient-hot" ? "border-white scale-110" : "border-transparent"}`}
                    title="Magenta Dream"
                  />
                  <button
                    onClick={() => setBgStyle("cyber-punk")}
                    className={`w-6 h-6 rounded-full bg-gradient-to-r from-pink-400 via-rose-500 to-amber-300 border-2 ${bgStyle === "cyber-punk" ? "border-white scale-110" : "border-transparent"}`}
                    title="Neo-Vibrant Solar"
                  />
                  <button
                    onClick={() => setBgStyle("dark-quantum")}
                    className={`w-6 h-6 rounded-full bg-gradient-to-r from-slate-900 via-pink-900 to-gray-800 border-2 ${bgStyle === "dark-quantum" ? "border-white scale-110" : "border-transparent"}`}
                    title="Dark Aura"
                  />
                </div>
              </div>

              {/* Toggle Switches */}
              <div className="space-y-2 pt-1 border-t border-white/[0.06]">
                <label className="flex items-center gap-2 cursor-pointer text-gray-300 font-mono text-[10px] select-none">
                  <input
                    type="checkbox"
                    checked={crtEffect}
                    onChange={(e) => setCrtEffect(e.target.checked)}
                    className="accent-pink-500"
                  />
                  CRT Scanlines Filter
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-gray-300 font-mono text-[10px] select-none">
                  <input
                    type="checkbox"
                    checked={glowingBorder}
                    onChange={(e) => setGlowingBorder(e.target.checked)}
                    className="accent-pink-500"
                  />
                  Active Glow Frames
                </label>
              </div>

              {/* Hologram Stamps */}
              <div>
                <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Certified Badges (Max 3)</label>
                <div className="flex flex-wrap gap-1">
                  {[
                    { id: "CREATIVE_CADET", label: "Creative Cadet", color: "border-purple-500 text-purple-300" },
                    { id: "CYBER_VLOG", label: "Studio Boss", color: "border-pink-500 text-pink-300" },
                    { id: "PM_SHRI_APPROVED", label: "PM SHRI Core", color: "border-yellow-500 text-yellow-300" },
                    { id: "CITIZEN_SAFE", label: "Netizen Certified", color: "border-cyan-500 text-cyan-300" }
                  ].map((stamp) => (
                    <button
                      key={stamp.id}
                      onClick={() => toggleStamp(stamp.id)}
                      className={`px-2 py-0.5 rounded text-[9px] font-mono border uppercase transition-colors ${
                        selectedStamps.includes(stamp.id)
                          ? `${stamp.color} bg-white/10 font-bold`
                          : "border-white/[0.06] text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      {stamp.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Templates */}
              <div>
                <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Preset Presets</label>
                <div className="flex gap-1.5 overflow-x-auto pb-1">
                  {templates.map((t, idx) => (
                    <button
                      key={idx}
                      onClick={() => applyTemplate(t)}
                      className="px-2 py-1 text-[9px] font-mono bg-white/[0.04] border border-white/[0.08] hover:border-pink-500/40 rounded text-gray-400 whitespace-nowrap"
                    >
                      Preset {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Poster Canvas Render Preview */}
            <div className="md:col-span-7 flex flex-col items-center">
              <div 
                className={`relative w-full aspect-[4/5] rounded-xl overflow-hidden transition-all duration-300 ${getBgClass()} ${glowingBorder ? "glow-pink border border-pink-500/40" : "border border-white/[0.1]"}`}
              >
                {/* CRT Scanline overlay class */}
                {crtEffect && <div className="absolute inset-0 scanlines opacity-50 z-10 pointer-events-none"></div>}

                {/* Aesthetic HUD Grids */}
                <div className="absolute inset-x-2 top-2 flex justify-between text-[8px] font-mono text-white/40 tracking-wider pointer-events-none uppercase">
                  <span>REC ● 60FPS</span>
                  <span>CAM_STUDIO_ALPHA</span>
                </div>

                <div className="absolute inset-x-2 bottom-2 flex justify-between text-[8px] font-mono text-white/40 tracking-wider pointer-events-none uppercase">
                  <span>RESOL: 4K UHD</span>
                  <span>PM SHRI CLUB V1</span>
                </div>

                {/* Grid Design Matrix */}
                <div className="absolute inset-0 bg-grid-pink bg-[size:16px_16px] opacity-10 pointer-events-none"></div>

                {/* Circular Aesthetic radar */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-white/[0.05] pointer-events-none flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full border border-white/[0.08] border-dashed"></div>
                </div>

                {/* Inner Content Block */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between items-center text-center">
                  <div className="mt-8">
                    <span className="text-[9px] tracking-widest font-mono text-pink-200/80 bg-black/40 px-2 py-0.5 rounded border border-pink-500/20 uppercase">
                      STUDENT MULTIMEDIA PROJECT
                    </span>
                  </div>

                  <div className="my-auto space-y-3 z-10">
                    <h4 className={`text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-white leading-none ${fontStyle}`}>
                      {heading || "POSTER NAME"}
                    </h4>
                    <p className="text-[10px] tracking-widest font-mono text-pink-100 uppercase opacity-90 max-w-[200px] mx-auto leading-relaxed bg-black/20 py-0.5 rounded">
                      {subheading || "Vidyalaya Cyber Hub"}
                    </p>
                  </div>

                  {/* Stamp Display */}
                  <div className="flex flex-wrap gap-1 pb-4">
                    {selectedStamps.map((stamp) => {
                      const stampText = stamp === "CREATIVE_CADET" ? "Creative Cadet" : stamp === "CYBER_VLOG" ? "Studio Boss" : stamp === "PM_SHRI_APPROVED" ? "PM SHRI Core" : "Netizen Certified";
                      return (
                        <span key={stamp} className="text-[7.5px] font-mono border border-white/50 bg-black/70 text-white font-semibold py-0.5 px-2 rounded-full uppercase tracking-wider scale-95 origin-center">
                          💮 {stampText}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="w-full mt-4 flex gap-2">
                <button
                  onClick={simulateDownload}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 text-xs bg-pink-600 hover:bg-pink-700 active:bg-pink-800 text-white rounded-lg font-display font-medium transition-all shadow-md active:scale-98"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Poster File</span>
                </button>
                <button
                  onClick={() => {
                    setHeading("CYBER SECURITY 101");
                    setSubheading("PM SHRI CYBER WATCH COHORT");
                    setSelectedStamps(["CITIZEN_SAFE", "PM_SHRI_APPROVED"]);
                  }}
                  className="p-2 border border-white/[0.08] hover:border-pink-500 bg-white/[0.02] hover:bg-white/[0.06] rounded-lg transition-all text-gray-400 hover:text-white"
                  title="Reset Options"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Simulated Download Notification */}
              <AnimatePresence>
                {downloadSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="w-full mt-3 p-3 bg-emerald-950/20 border border-emerald-500/30 rounded-xl flex gap-2.5"
                  >
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-[11px] font-sans text-gray-300">
                      <span className="font-semibold text-emerald-400 block">Poster Render Successful!</span>
                      Downloaded <code className="font-mono text-emerald-300">cyber_cover_render.png</code> (3.4 MB) under school Creative Commons (CC BY-NC 4.0) policy.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Dynamic Auto-Media Player & Drive Previewer */}
        <div className="mt-8 border border-white/[0.06] bg-black/40 rounded-2xl p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-pink-500/5 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4 pb-3 border-b border-white/[0.06]">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-pink-500/10 text-pink-400">
                <Youtube className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm md:text-base font-display font-medium text-pink-100">
                  🎥 स्मार्ट स्कूल ऑटो-मीडिया कनवर्टर (Safe YouTube & Google Drive Live Viewer)
                </h3>
                <p className="text-[10px] font-mono text-gray-400 uppercase tracking-wide">
                  Auto-embedding & Stream processor // zero CORS runtime errors
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono text-pink-400 bg-pink-950/20 px-2 py-0.5 rounded border border-pink-500/20">
              ⚡ LIVE SANDBOX
            </span>
          </div>

          <p className="text-xs text-gray-300 mb-4 leading-relaxed">
            यूट्यूब वीडियो या गूगल ड्राइव के साधारण लिंक यहाँ पेस्ट करें। यह सिस्टम उन्हें <span className="text-pink-400 font-semibold font-mono">एम्बेड यूआरएल (embed/preview)</span> में आटोमेटिक प्रोसेस कर देगा ताकि वे प्रोजेक्ट में बिना किसी रुकावट के सीधे प्ले हो सकें।
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Input Controls */}
            <div className="lg:col-span-4 space-y-4 text-xs font-sans">
              <div>
                <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">
                  वीडियो या गूगल ड्राइव लिंक डालें (Paste Shared URL)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={mediaUrl}
                    onChange={(e) => processUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-pink-500 outline-none rounded bg-black/40 px-3 py-2 pr-8 text-gray-200 text-xs font-mono"
                  />
                  <Link className="absolute right-2.5 top-2.5 w-4 h-4 text-gray-500" />
                </div>
                {errorMessage && (
                  <p className="text-[10px] text-amber-400 font-sans mt-1 leading-normal">
                    ⚠ {errorMessage}
                  </p>
                )}
              </div>

              {/* Presets to test */}
              <div className="space-y-2">
                <span className="block text-[10px] font-mono text-gray-400 uppercase">
                  परीक्षण के लिए उदाहरण चुनें (Click to load safe templates)
                </span>
                
                <div className="flex flex-col gap-1.5">
                  <button
                    onClick={() => processUrl("https://www.youtube.com/watch?v=S0Xnyh-QYnI")}
                    className={`text-left p-2 rounded border text-[11px] transition-all flex items-center gap-2 ${
                      mediaUrl.includes("S0Xnyh-QYnI")
                        ? "bg-pink-950/20 border-pink-500 text-pink-300 font-semibold"
                        : "bg-white/[0.02] border-white/[0.05] text-gray-400 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className="text-red-500">🔴</span>
                    <div>
                      <span className="block font-medium">CYBER SECURITY GUIDE</span>
                      <span className="text-[9px] font-mono text-gray-500">NCERT Awareness Clip</span>
                    </div>
                  </button>

                  <button
                    onClick={() => processUrl("https://www.youtube.com/watch?v=Xh06_9d9t_4")}
                    className={`text-left p-2 rounded border text-[11px] transition-all flex items-center gap-2 ${
                      mediaUrl.includes("Xh06_9d9t_4")
                        ? "bg-pink-950/20 border-pink-500 text-pink-300 font-semibold"
                        : "bg-white/[0.02] border-white/[0.05] text-gray-400 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className="text-orange-500">🔴</span>
                    <div>
                      <span className="block font-medium">DIGITAL FOOTPRINTS</span>
                      <span className="text-[9px] font-mono text-gray-500">Student Safety Guide</span>
                    </div>
                  </button>

                  <button
                    onClick={() => processUrl("https://drive.google.com/file/d/1X_Zp8e3E9_u9fUf-Xm8N6rM7oPlx_Wq1/view")}
                    className={`text-left p-2 rounded border text-[11px] transition-all flex items-center gap-2 ${
                      mediaUrl.includes("1X_Zp8e3E9_u9fUf-Xm8N6rM7oPlx_Wq1")
                        ? "bg-emerald-950/20 border-emerald-500 text-emerald-300 font-semibold"
                        : "bg-white/[0.02] border-white/[0.05] text-gray-400 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className="text-emerald-500">📁</span>
                    <div>
                      <span className="block font-medium">STUDY MATERIAL DOCS</span>
                      <span className="text-[9px] font-mono text-gray-500">Google Drive Live File</span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Status details */}
              <div className="bg-black/30 border border-white/[0.04] p-3 rounded-lg space-y-1.5 text-[10px] font-mono text-gray-400">
                <div className="text-[9px] font-semibold text-gray-300 uppercase tracking-wider">पार्सिंग प्रोग्रेस (Processor Output):</div>
                <div>ID प्ररूप: <span className="text-emerald-400">{isDrive ? "Drive Identifier" : "YouTube Identifier"}</span></div>
                <div className="break-all">लक्ष्य: <span className="text-pink-300">{embedUrl || "None"}</span></div>
              </div>
            </div>

            {/* Embed Sandbox Screen View */}
            <div className="lg:col-span-8 flex flex-col">
              <div className="relative w-full aspect-video rounded-xl bg-black border border-white/[0.08] overflow-hidden shadow-2xl flex items-center justify-center">
                
                {embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title="Live Cyber Club Media Stream"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0 absolute inset-0 z-10"
                    referrerPolicy="no-referrer"
                  ></iframe>
                ) : (
                  <div className="text-center p-6 space-y-2">
                    <Youtube className="w-10 h-10 text-gray-600 mx-auto animate-bounce" />
                    <p className="text-xs text-gray-400 font-mono">वेटिंग फॉर यूआरएल स्ट्रीम...</p>
                  </div>
                )}
                
                {/* Decorative border overlays */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-pink-500 z-20 pointer-events-none"></div>
                <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-pink-500 z-20 pointer-events-none"></div>
                <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-pink-500 z-20 pointer-events-none"></div>
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-pink-500 z-20 pointer-events-none"></div>
              </div>

              <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono text-gray-500 uppercase">
                <span>⚡ सुरक्षित शिक्षा फ्रेम</span>
                <span>रेस्पॉन्सिव एम्बेड मोड एक्टिव</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
