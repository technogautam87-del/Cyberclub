/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Database, FileSpreadsheet, BarChart3, Table2, 
  Play, Pause, RotateCcw, StepForward, ArrowUpDown, 
  ChevronRight, RefreshCw, Layers, CheckSquare 
} from "lucide-react";
import { usePortfolio } from "../PortfolioContext";

export default function DataMiners() {
  const { blocks } = usePortfolio();
  const blockData = blocks.find((b) => b.id === "data")!;
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null);

  // Sorting Simulator State
  const initialArray = [45, 82, 35, 90, 15, 60, 72];
  const [array, setArray] = useState<number[]>([...initialArray]);
  const [activeIndices, setActiveIndices] = useState<number[]>([]);
  const [sortedIndices, setSortedIndices] = useState<number[]>([]);
  const [algoType, setAlgoType] = useState<"bubble" | "selection">("bubble");
  const [isSorting, setIsSorting] = useState(false);
  const [stepDescr, setStepDescr] = useState("Click 'Start Auto-Play' or 'Single Step' to explore dynamic algorithm state tracking.");

  // Bubble sort internal state for Step-by-Step
  const [bubbleState, setBubbleState] = useState({ i: 0, j: 0, swapped: false, complete: false });
  // Selection sort internal state for Step-by-Step
  const [selectionState, setSelectionState] = useState({ i: 0, j: 1, minIdx: 0, complete: false });

  // Reset Sorting Array
  const handleResetArr = () => {
    setArray([...initialArray]);
    setActiveIndices([]);
    setSortedIndices([]);
    setIsSorting(false);
    setBubbleState({ i: 0, j: 0, swapped: false, complete: false });
    setSelectionState({ i: 0, j: 1, minIdx: 0, complete: false });
    setStepDescr("Array reset to initial randomized school test registers.");
  };

  // Perform single step of sorting algorithm
  const performSingleStep = () => {
    let arr = [...array];
    const n = arr.length;

    if (algoType === "bubble") {
      let { i, j, swapped, complete } = bubbleState;
      if (complete) {
        setStepDescr("Array is already fully sorted! Bubble Sort completes.");
        return;
      }

      // We compare arr[j] and arr[j+1]
      setActiveIndices([j, j + 1]);
      if (arr[j] > arr[j + 1]) {
        // Swap
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        swapped = true;
        setStepDescr(`Swapped entries: ${arr[j+1]} > ${arr[j]}. Element ${arr[j+1]} bubble-swaps right.`);
      } else {
        setStepDescr(`No swap needed: ${arr[j]} <= ${arr[j+1]}. Array layout maintains stability.`);
      }

      // Move pointer
      j += 1;
      if (j >= n - 1 - i) {
        // One pass complete
        const newSorted = [...sortedIndices, n - 1 - i];
        setSortedIndices(newSorted);
        j = 0;
        i += 1;
        if (i >= n - 1) {
          complete = true;
          setSortedIndices([0, 1, 2, 3, 4, 5, 6]);
        }
      }

      setArray(arr);
      setBubbleState({ i, j, swapped, complete });
    } else {
      // Selection Sort Step
      let { i, j, minIdx, complete } = selectionState;
      if (complete || i >= n - 1) {
        setSortedIndices([0, 1, 2, 3, 4, 5, 6]);
        setStepDescr("Array is fully sorted! Selection Sort completes.");
        return;
      }

      setActiveIndices([j, minIdx]);
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        setStepDescr(`New minimum identified: ${arr[j]} at register index ${j}.`);
      } else {
        setStepDescr(`Scanning index ${j}: Value ${arr[j]} is not smaller than minimum ${arr[minIdx]}.`);
      }

      j += 1;
      if (j >= n) {
        // Swap min item with current outer pointer i
        if (minIdx !== i) {
          const temp = arr[i];
          arr[i] = arr[minIdx];
          arr[minIdx] = temp;
          setStepDescr(`Swapping absolute minimum (${arr[i]}) with outer register pointer (${temp}) at index ${i}.`);
        } else {
          setStepDescr(`No swap needed. Index ${i} already holds minimum value (${arr[i]}).`);
        }
        
        const newSorted = [...sortedIndices, i];
        setSortedIndices(newSorted);
        
        i += 1;
        j = i + 1;
        minIdx = i;
        if (i >= n - 1) {
          complete = true;
          setSortedIndices([0, 1, 2, 3, 4, 5, 6]);
        }
      }

      setArray(arr);
      setSelectionState({ i, j, minIdx, complete });
    }
  };

  // Autoplay handler
  useEffect(() => {
    let timerID: any;
    if (isSorting) {
      timerID = setInterval(() => {
        // Check if finished
        const completed = algoType === "bubble" ? bubbleState.complete : selectionState.complete;
        if (completed) {
          setIsSorting(false);
          setActiveIndices([]);
        } else {
          performSingleStep();
        }
      }, 700);
    }
    return () => clearInterval(timerID);
  }, [isSorting, array, algoType, bubbleState, selectionState]);

  // Pivot Table workbook model
  const mockStudents = [
    { name: "Rohit", grade: "Gr-IX", group: "Sentinels", hours: 24, activities: 5 },
    { name: "Sneha", grade: "Gr-XII", group: "Miners", hours: 36, activities: 8 },
    { name: "Gagan", grade: "Gr-IX", group: "Sentinels", hours: 18, activities: 4 },
    { name: "Arjun", grade: "Gr-XI", group: "Hackers", hours: 32, activities: 7 },
    { name: "Neha", grade: "Gr-X", group: "Creators", hours: 28, activities: 6 },
    { name: "Karan", grade: "Gr-XI", group: "Architects", hours: 30, activities: 6 },
    { name: "Tannu", grade: "Gr-X", group: "Creators", hours: 26, activities: 5 },
  ];

  const [rowDimension, setRowDimension] = useState<"grade" | "group">("grade");

  // Dynamically group students using simple js aggregations
  const getPivotData = () => {
    const summary: Record<string, { count: number; totalHrs: number; maxAct: number }> = {};
    mockStudents.forEach((student) => {
      const keyValue = rowDimension === "grade" ? student.grade : student.group;
      if (!summary[keyValue]) {
        summary[keyValue] = { count: 0, totalHrs: 0, maxAct: 0 };
      }
      summary[keyValue].count += 1;
      summary[keyValue].totalHrs += student.hours;
      summary[keyValue].maxAct = Math.max(summary[keyValue].maxAct, student.activities);
    });

    return Object.entries(summary).map(([key, value]) => ({
      dimension: key,
      ...value,
    }));
  };

  const pivotRows = getPivotData();

  return (
    <section id="section-data" className="relative p-6 md:p-10 border-b border-white/[0.06] cyber-dots">
      <div className="absolute top-0 right-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header Banner */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg glow-emerald">
            <Database className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs font-mono font-semibold tracking-wider text-emerald-400 uppercase">Block 03 // Analytic Node</span>
            <h2 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200">
              {blockData.title}
            </h2>
          </div>
        </div>
        <p className="text-gray-400 text-base max-w-3xl font-sans mt-2">
          {blockData.tagline}
        </p>
      </div>

      {/* Primary Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Activities List and Pivot Table */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border border-white/[0.06] bg-black/40 rounded-2xl p-5 relative">
            <h3 className="text-sm font-display font-medium text-emerald-300 uppercase tracking-wider mb-3">Activities Dossier</h3>
            
            <div className="space-y-2.5">
              {blockData.activities.map((act) => {
                const Icon = act.id === "d1" ? FileSpreadsheet : act.id === "d2" ? BarChart3 : act.id === "d3" ? Table2 : CheckSquare;
                return (
                  <div
                    key={act.id}
                    onClick={() => setSelectedActivity(selectedActivity === act.id ? null : act.id)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      selectedActivity === act.id 
                        ? "bg-emerald-950/20 border-emerald-500/40"
                        : "bg-white/[0.01] border-white/[0.05] hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-emerald-400" />
                        <span className="font-display font-medium text-xs text-gray-200">{act.title}</span>
                      </div>
                      <span className="text-[9px] font-mono bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded uppercase border border-emerald-500/20">
                        {act.badge}
                      </span>
                    </div>
                    {selectedActivity === act.id && (
                      <motion.p 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="text-[11px] text-gray-400 mt-2 pt-2 border-t border-white/[0.04] leading-relaxed"
                      >
                        {act.desc}
                      </motion.p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Practical Pivot Table Grid */}
          <div className="border border-white/[0.06] bg-black/40 rounded-2xl p-5 relative">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <FileSpreadsheet className="w-4.5 h-4.5 text-emerald-400" />
                <h3 className="text-sm font-display font-medium text-emerald-100">Vidyalaya Attendance Pivot Matrix</h3>
              </div>
              <div className="flex gap-1 bg-white/[0.03] p-0.5 rounded border border-white/[0.06]">
                <button
                  onClick={() => setRowDimension("grade")}
                  className={`px-2 py-0.5 text-[9px] font-mono rounded ${rowDimension === "grade" ? "bg-emerald-500/20 text-emerald-300 font-bold" : "text-gray-400"}`}
                >
                  Grade
                </button>
                <button
                  onClick={() => setRowDimension("group")}
                  className={`px-3 py-0.5 text-[9px] font-mono rounded ${rowDimension === "group" ? "bg-emerald-500/20 text-emerald-300 font-bold" : "text-gray-400"}`}
                >
                  Block
                </button>
              </div>
            </div>

            <p className="text-[11px] text-gray-400 mb-3 leading-normal">
              Aggregating attendance vectors dynamically. Toggle rows to group hours and maximize metrics.
            </p>

            <div className="overflow-x-auto rounded-lg border border-white/[0.06] text-[10px] font-mono">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/[0.02] border-b border-white/[0.06] text-gray-400 uppercase tracking-wider text-[9px]">
                    <th className="p-2 py-2.5 font-semibold text-emerald-400">Row: {rowDimension === "grade" ? "Grade Level" : "Club Division"}</th>
                    <th className="p-2 py-2.5 font-semibold">Active Cadets</th>
                    <th className="p-2 py-2.5 font-semibold">Cumulative Hours</th>
                    <th className="p-2 py-2.5 font-semibold text-right">Max Scope</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {pivotRows.map((row) => (
                    <tr key={row.dimension} className="hover:bg-white/[0.01] transition-colors">
                      <td className="p-2 py-2.5 text-gray-200 font-bold">{row.dimension}</td>
                      <td className="p-2 py-2.5 text-gray-300">{row.count}</td>
                      <td className="p-2 py-2.5 text-emerald-300 font-semibold">{row.totalHrs} hrs</td>
                      <td className="p-2 py-2.5 text-gray-400 text-right">{row.maxAct} modules</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Algorithmic Sorting Simulator */}
        <div className="lg:col-span-7 flex flex-col border border-white/[0.06] bg-black/40 rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4 border-b border-white/[0.06] pb-3">
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-5 h-5 text-emerald-400 animate-pulse" />
              <h3 className="text-base font-display font-medium text-emerald-100">Live Computational Sorting Arena</h3>
            </div>

            {/* Algorithm Switcher */}
            <div className="flex gap-1.5 bg-white/[0.03] p-0.5 rounded-lg border border-white/[0.06] text-xs">
              <button
                onClick={() => {
                  setAlgoType("bubble");
                  handleResetArr();
                }}
                className={`px-3 py-1 font-display font-medium rounded-md transition-all ${
                  algoType === "bubble" ? "bg-emerald-600 text-white shadow-sm" : "text-gray-400 hover:text-white"
                }`}
              >
                Bubble Sort
              </button>
              <button
                onClick={() => {
                  setAlgoType("selection");
                  handleResetArr();
                }}
                className={`px-3 py-1 font-display font-medium rounded-md transition-all ${
                  algoType === "selection" ? "bg-emerald-600 text-white shadow-sm" : "text-gray-400 hover:text-white"
                }`}
              >
                Selection Sort
              </button>
            </div>
          </div>

          <p className="text-xs text-gray-400 mb-6 leading-relaxed">
            Trace the steps compilers execute behind spreadsheet filters. Check the comparisons <span className="text-amber-400 font-mono font-semibold">(gold)</span>, finished entries <span className="text-emerald-400 font-mono font-semibold">(emerald)</span>, and unsorted assets.
          </p>

          {/* Interactive Graph Representation */}
          <div className="flex-1 flex items-end justify-between gap-3 h-52 mb-6 bg-black/60 p-6 rounded-xl border border-white/[0.04] relative">
            
            {/* Background grid indicators */}
            <div className="absolute inset-x-0 top-1/4 border-b border-white/[0.03] text-[9px] font-mono text-gray-600 pl-2">75% capacity</div>
            <div className="absolute inset-x-0 top-2/4 border-b border-white/[0.03] text-[9px] font-mono text-gray-600 pl-2">50% capacity</div>
            <div className="absolute inset-x-0 top-3/4 border-b border-white/[0.03] text-[9px] font-mono text-gray-600 pl-2">25% capacity</div>

            {array.map((val, idx) => {
              const isActive = activeIndices.includes(idx);
              const isSorted = sortedIndices.includes(idx);
              
              let barColor = "bg-white/[0.08] border border-white/[0.1]";
              if (isActive) {
                barColor = "bg-amber-500 border border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.4)]";
              } else if (isSorted) {
                barColor = "bg-emerald-500 border border-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.3)]";
              }

              return (
                <div key={idx} className="flex-1 flex flex-col items-center z-10">
                  <span className={`text-[10px] font-mono font-bold mb-1 ${isActive ? "text-amber-400" : isSorted ? "text-emerald-400" : "text-gray-400"}`}>
                    {val}
                  </span>
                  
                  {/* Dynamic Height Bar */}
                  <motion.div
                    animate={{ height: `${val}%` }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className={`w-full min-h-[10px] rounded-t-lg transition-colors ${barColor}`}
                  />
                  
                  <span className="text-[8px] font-mono text-gray-500 mt-1 uppercase">INDEX {idx}</span>
                </div>
              );
            })}
          </div>

          {/* Debug Console Logs */}
          <div className="bg-[#050608] border border-emerald-900/30 p-3 rounded-lg text-[11px] font-mono flex gap-2.5 items-start mb-4 h-16 max-h-16 overflow-y-auto">
            <span className="text-emerald-500 select-none">$</span>
            <div className="text-gray-400 flex-1 leading-normal">
              {stepDescr}
            </div>
          </div>

          {/* Execution Controls Buttons */}
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => setIsSorting(!isSorting)}
              className="flex items-center gap-2 py-2 px-4 rounded-xl text-xs font-display font-medium text-white transition-all bg-emerald-600 hover:bg-emerald-700 active:scale-98 shadow-md"
            >
              {isSorting ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isSorting ? "Pause Execution" : "Start Auto-Play"}</span>
            </button>

            <button
              disabled={isSorting}
              onClick={performSingleStep}
              className={`flex items-center gap-2 py-2 px-4 rounded-xl text-xs font-display font-medium border transition-all active:scale-98 ${
                isSorting 
                  ? "bg-white/[0.01] text-gray-500 border-white/[0.04] cursor-not-allowed" 
                  : "bg-white/[0.03] border-white/[0.08] hover:border-emerald-500 hover:bg-emerald-550/10 text-gray-200"
              }`}
            >
              <StepForward className="w-4 h-4" />
              <span>Step Instruction</span>
            </button>

            <button
              onClick={handleResetArr}
              className="flex items-center gap-2 py-2 px-3 rounded-xl text-xs font-display font-medium border border-white/[0.08] hover:border-red-500/40 bg-white/[0.02] hover:bg-red-950/10 text-gray-400 hover:text-red-400 transition-all ml-auto"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Values</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Process Steps for Data Mining Block */}
      <div className="mt-8 border border-white/[0.06] bg-black/40 rounded-2xl p-5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/[0.06]">
          <Layers className="w-5 h-5 text-emerald-400" />
          <div>
            <h3 className="text-sm md:text-base font-display font-medium text-emerald-100">
              📊 डेटा माइनिंग और एनालिसिस के सरल चरण (Data Mining Process Stages)
            </h3>
            <p className="text-[10px] font-mono text-gray-400 uppercase">
              How young analysts mine school database models step-by-step
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            {
              step: "चरण 01",
              title: "डाटा निष्कर्षण (Data Extraction)",
              detail: "भौतिक विद्यालय रजिस्टरों, लॉग फ़ाइलों या स्प्रेडशीट्स से कच्चा (raw) डेटा एकत्र करना और उसे JSON संरचना में बदलना।",
              badge: "RAW DATA INPUT",
              color: "border-teal-500/30 text-teal-300"
            },
            {
              step: "चरण 02",
              title: "डेटा क्लीनिंग (Data Cleansing)",
              detail: "गलत स्पेलिंग सुधारना, खाली (null) मानों को हटाना या भरना, और अतिरिक्त डुप्लिकेट्स को फ़िल्टर करके डेटा साज़िश को मजबूत करना।",
              badge: "FILTER INTEGRITY",
              color: "border-emerald-500/30 text-emerald-300"
            },
            {
              step: "चरण 03",
              title: "एकत्रीकरण (Aggregation & Pivot)",
              detail: "विभिन्न श्रेणियों जैसे 'Grade' या 'Club Division' के अनुसार डेटा का वर्गीकरण करना (जैसी हमारी ऊपर की अटेंडेंस टेबल है)।",
              badge: "PIVOT SUMMARIZATION",
              color: "border-cyan-500/30 text-cyan-300"
            },
            {
              step: "चरण 04",
              title: "कलनविधि सॉर्टिंग (Algorithmic Sorting)",
              detail: "कम्यूटर के 'Bubble' या 'Selection' एल्गोरिदम चक्र का उपयोग कर अंतिम व्यवस्थित सूचियों (Sorted arrays) को लोड व प्रस्तुत करना।",
              badge: "COMPILING OUT",
              color: "border-indigo-500/30 text-indigo-300"
            }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="p-3.5 bg-white/[0.01] border border-white/[0.06] hover:border-emerald-500/30 rounded-xl transition-all space-y-2 relative"
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold">
                  {item.step}
                </span>
                <span className="text-[8px] font-mono text-gray-500">
                  {item.badge}
                </span>
              </div>
              <h4 className="text-xs font-display font-bold text-gray-200">
                {item.title}
              </h4>
              <p className="text-[11px] text-gray-400 leading-relaxed font-sans">
                {item.detail}
              </p>
              
              {/* Connector line for large screens */}
              {idx < 3 && (
                <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-gray-600 font-mono text-xs select-none">
                  ➜
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 bg-emerald-950/10 border border-emerald-500/15 rounded-lg text-[11px] font-sans text-gray-400 flex items-start gap-2">
          <span className="text-emerald-400 mt-0.5 text-xs">💡</span>
          <span>
            <strong>क्लब गतिविधि संकेत:</strong> डेटा सॉर्टिंग एरिना में डेटा के व्यवस्थित होने की दर को समझने के लिए आप <strong>'Step Instruction'</strong> का प्रयोग कर सकते हैं। यह कंपाइलर के आंतरिक डेटा स्वैपिंग पल्स को दर्शाता है।
          </span>
        </div>
      </div>
    </section>
  );
}
