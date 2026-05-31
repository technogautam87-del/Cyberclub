/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, Star, Filter, Eye, Layers, ExternalLink, 
  Video, ShieldCheck, Database, Cpu, Binary 
} from "lucide-react";
import { usePortfolio } from "../PortfolioContext";

export default function ProjectGallery() {
  const [activeTab, setActiveTab ] = useState<string>("all");
  const { projects, updateProject } = usePortfolio();

  const incrementLikes = (id: string) => {
    const proj = projects.find((p) => p.id === id);
    if (proj) {
      updateProject(id, { likes: (proj.likes || 0) + 1 });
    }
  };

  const incrementStars = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const proj = projects.find((p) => p.id === id);
    if (proj) {
      updateProject(id, { stars: (proj.stars || 0) + 1 });
    }
  };

  const filteredProjects = activeTab === "all" 
    ? projects 
    : projects.filter(item => item.category === activeTab);

  const categoryMetadata = [
    { id: "all", label: "Show All", color: "border-white/[0.08] hover:border-white text-gray-300" },
    { id: "content", label: "Media Labs", color: "border-pink-500/30 text-pink-300 hover:bg-pink-500/10" },
    { id: "cyber", label: "Security Hub", color: "border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10" },
    { id: "data", label: "Data Miner", color: "border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/10" },
    { id: "hardware", label: "Physical IoT", color: "border-orange-500/30 text-orange-300 hover:bg-orange-500/10" },
    { id: "logic", label: "Algorithm Logic", color: "border-purple-500/30 text-purple-300 hover:bg-purple-500/10" }
  ];

  return (
    <section id="club-gallery" className="relative p-6 md:p-10 border-b border-white/[0.06] cyber-dots">
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-indigo-500/[0.03] rounded-full blur-3xl pointer-events-none"></div>

      {/* Main header block */}
      <div className="mb-8 text-center max-w-3xl mx-auto">
        <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">// Vidyalaya Student Arena</span>
        <h2 className="text-3xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500 mt-2 mb-3">
          Cyber Club Project Showcase
        </h2>
        <p className="text-gray-400 text-sm leading-relaxed">
          Check out authentic practical portfolios designed by students of PM Shri Vidyalaya. Click interactive counters to show appreciation and boost peer motivation.
        </p>

        {/* Tab Selection Filter Chips */}
        <div className="flex flex-wrap justify-center gap-1.5 mt-6 mb-8 max-w-2xl mx-auto">
          {categoryMetadata.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1 text-xs font-mono rounded-lg border transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-indigo-600 border-indigo-400 text-white font-bold shadow-[0_0_10px_rgba(79,70,229,0.4)]"
                  : tab.color
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid content list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((proj) => {
            
            // Get proper visual representations color
            let cardAccentColor = "border-white/[0.08]";
            let topBannerGradient = "from-slate-900 to-slate-800";
            let tagBadgeStyles = "bg-white/[0.04] text-gray-400";
            let Icon = Layers;

            if (proj.category === "content") {
              cardAccentColor = "hover:border-pink-500/40 hover:shadow-[0_0_15px_rgba(236,72,153,0.1)]";
              topBannerGradient = "from-pink-900 via-purple-900 to-indigo-950";
              tagBadgeStyles = "bg-pink-500/10 border border-pink-500/20 text-pink-400";
              Icon = Video;
            } else if (proj.category === "cyber") {
              cardAccentColor = "hover:border-cyan-500/40 hover:shadow-[0_0_15px_rgba(6,182,212,0.1)]";
              topBannerGradient = "from-cyan-900 via-blue-900 to-slate-950";
              tagBadgeStyles = "bg-cyan-500/10 border border-cyan-500/20 text-cyan-400";
              Icon = ShieldCheck;
            } else if (proj.category === "data") {
              cardAccentColor = "hover:border-emerald-500/40 hover:shadow-[0_0_15px_rgba(16,185,129,0.1)]";
              topBannerGradient = "from-emerald-950 via-teal-900 to-slate-950";
              tagBadgeStyles = "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400";
              Icon = Database;
            } else if (proj.category === "hardware") {
              cardAccentColor = "hover:border-orange-500/40 hover:shadow-[0_0_15px_rgba(249,115,22,0.1)]";
              topBannerGradient = "from-orange-900 via-red-950 to-slate-950";
              tagBadgeStyles = "bg-orange-500/10 border border-orange-500/20 text-orange-400";
              Icon = Cpu;
            } else if (proj.category === "logic") {
              cardAccentColor = "hover:border-purple-500/40 hover:shadow-[0_0_15px_rgba(139,92,246,0.1)]";
              topBannerGradient = "from-purple-900 via-violet-950 to-slate-950";
              tagBadgeStyles = "bg-purple-500/10 border border-purple-500/20 text-purple-400";
              Icon = Binary;
            }

            return (
              <motion.div
                key={proj.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className={`bg-black/40 border border-white/[0.05] rounded-2xl overflow-hidden flex flex-col justify-between transition-all ${cardAccentColor}`}
              >
                {/* Visual Thumbnail Frame */}
                <div className={`h-36 bg-gradient-to-br ${topBannerGradient} p-4 relative overflow-hidden flex items-center justify-center border-b border-white/[0.04]`}>
                  {/* Accent grid lines */}
                  <div className="absolute inset-0 cyber-grid opacity-15 pointer-events-none"></div>

                  <Icon className="w-12 h-12 text-white/20 select-none" />

                  {/* Absolute Badge corner indicators */}
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[8px] font-mono bg-black/60 border border-white/[0.08] text-gray-300 uppercase tracking-widest">
                    {proj.creator} • {proj.grade}
                  </span>

                  <span className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 text-[10px] font-mono text-white/50 bg-black/45 px-2 py-0.5 rounded-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Verified
                  </span>
                </div>

                {/* Body Content Info */}
                <div className="p-5 flex-1 flex flex-col h-full justify-between">
                  <div>
                    <h3 className="text-base font-display font-bold text-gray-100">{proj.title}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed mt-2 line-clamp-3">
                      {proj.desc}
                    </p>

                    {/* Tags List */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {proj.tags.map(tag => (
                        <span key={tag} className={`text-[10px] font-mono px-2 py-0.5 rounded ${tagBadgeStyles}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interactive likes & reviews counters */}
                  <div className="flex justify-between items-center border-t border-white/[0.04] pt-4 mt-5">
                    <button
                      onClick={() => incrementLikes(proj.id)}
                      className="flex items-center gap-1.5 text-xs font-mono text-gray-400 hover:text-red-400 transition-colors cursor-pointer group outline-none"
                    >
                      <Heart className="w-4 h-4 text-gray-500 group-hover:text-red-400 transition-transform active:scale-125" />
                      <span>{proj.likes} Likes</span>
                    </button>

                    <button
                      onClick={(e) => incrementStars(proj.id, e)}
                      className="flex items-center gap-1.5 text-xs font-mono text-gray-400 hover:text-amber-400 transition-colors cursor-pointer group outline-none"
                    >
                      <Star className="w-4 h-4 text-gray-500 group-hover:text-amber-400 transition-transform active:rotate-12" />
                      <span>{proj.stars} Stars</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
