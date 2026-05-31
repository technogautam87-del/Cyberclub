/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Binary, Terminal, ToggleLeft, HelpCircle, Gamepad2, 
  Play, CheckCircle2, AlertOctagon, RotateCcw, GitMerge, 
  ChevronRight, ArrowRight 
} from "lucide-react";
import { usePortfolio } from "../PortfolioContext";

export default function LogicArchitects() {
  const { blocks } = usePortfolio();
  const blockData = blocks.find((b) => b.id === "logic")!;
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null);

  // Logic Gates State
  const [inputA, setInputA] = useState<0 | 1>(0);
  const [inputB, setInputB] = useState<0 | 1>(0);
  const [gate, setGate] = useState<"AND" | "OR" | "XOR" | "NAND" | "NOT">("AND");
  const [gateOutput, setGateOutput] = useState<0 | 1>(0);

  // Recalculate Gate Output
  useEffect(() => {
    switch (gate) {
      case "AND":
        setGateOutput((inputA && inputB) ? 1 : 0);
        break;
      case "OR":
        setGateOutput((inputA || inputB) ? 1 : 0);
        break;
      case "XOR":
        setGateOutput((inputA !== inputB) ? 1 : 0);
        break;
      case "NAND":
        setGateOutput((!(inputA && inputB)) ? 1 : 0);
        break;
      case "NOT":
        setGateOutput((!inputA) ? 1 : 0); // NOT only processes Input A in this diagram
        break;
    }
  }, [inputA, inputB, gate]);

  const truthTables = {
    AND: [
      { a: 0, b: 0, out: 0 },
      { a: 0, b: 1, out: 0 },
      { a: 1, b: 0, out: 0 },
      { a: 1, b: 1, out: 1 },
    ],
    OR: [
      { a: 0, b: 0, out: 0 },
      { a: 0, b: 1, out: 1 },
      { a: 1, b: 0, out: 1 },
      { a: 1, b: 1, out: 1 },
    ],
    XOR: [
      { a: 0, b: 0, out: 0 },
      { a: 0, b: 1, out: 1 },
      { a: 1, b: 0, out: 1 },
      { a: 1, b: 1, out: 0 },
    ],
    NAND: [
      { a: 0, b: 0, out: 1 },
      { a: 0, b: 1, out: 1 },
      { a: 1, b: 0, out: 1 },
      { a: 1, b: 1, out: 0 },
    ],
    NOT: [
      { a: 0, b: 0, out: 1 }, // ignore B
      { a: 0, b: 1, out: 1 },
      { a: 1, b: 0, out: 0 },
      { a: 1, b: 1, out: 0 },
    ],
  };

  // Python Sandbox State
  const [bugCodeParam, setBugCodeParam] = useState("");
  const [pythonStatus, setPythonStatus] = useState<"idle" | "success" | "error">("idle");
  const [pythonConsole, setPythonConsole] = useState<string[]>([
    "Python 3.11 interactive environment active.",
    "Solve the structural algorithm to verify logic compilation streams."
  ]);

  const executePythonBugtest = () => {
    if (!bugCodeParam) {
      setPythonStatus("idle");
      return;
    }

    setPythonConsole(prev => [...prev, `>>> Compilation requested...`, `>>> Evaluating find_max([12, 45, 92, 15, 60])`]);

    setTimeout(() => {
      if (bugCodeParam === ">") {
        setPythonStatus("success");
        setPythonConsole(prev => [
          ...prev,
          `[PROCESS_COMPLETED] exit code: 0`,
          `RESULT: Captured index maximum = 92 correctly.`,
          `👑 EXCELLENT! High-performance comparison logic successfully resolved.`
        ]);
      } else {
        setPythonStatus("error");
        setPythonConsole(prev => [
          ...prev,
          `[RUNTIME_ERROR] Traceback (most recent call last):`,
          `  File "cyber_max.py", line 5, in find_max`,
          `AssertionError: Expected 92, returned ${bugCodeParam === "<" ? "12" : "None"}.`,
          `❌ WRONG CODE TRACE: Logic does not filter maximum boundaries.`
        ]);
      }
    }, 1200);
  };

  return (
    <section id="section-logic" className="relative p-6 md:p-10 border-b border-white/[0.06] cyber-dots">
      <div className="absolute top-0 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header Banner */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 text-white shadow-lg glow-purple">
            <Binary className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs font-mono font-semibold tracking-wider text-purple-400 uppercase">Block 05 // Computations Core</span>
            <h2 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-violet-300 to-indigo-300">
              {blockData.title}
            </h2>
          </div>
        </div>
        <p className="text-gray-400 text-base max-w-3xl font-sans mt-2">
          {blockData.tagline}
        </p>
      </div>

      {/* Interactivity Section Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Logic Gate Workspace */}
        <div className="lg:col-span-7 flex flex-col border border-white/[0.06] bg-black/40 rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4 border-b border-white/[0.06] pb-3">
            <div className="flex items-center gap-2">
              <GitMerge className="w-5 h-5 text-purple-400 animate-pulse" />
              <h3 className="text-base font-display font-medium text-purple-100">Interactive Logic Boolean Sandbox</h3>
            </div>
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest leading-none">Gate: {gate}</span>
          </div>

          <p className="text-xs text-gray-400 mb-6 leading-relaxed">
            Cascading switches translate high volt signals into calculations. Click Inputs A & B to toggle voltage streams (1 = ON, 0 = OFF) and see output states shift.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Visual Circuit Rendering */}
            <div className="md:col-span-6 flex flex-col items-center justify-center p-4 bg-black/60 rounded-xl border border-white/[0.03] min-h-[220px] relative">
              {/* Wiring SVG overlay */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Line A */}
                <path 
                  d="M 50,70 L 100,70 L 100,90" 
                  fill="none" 
                  stroke={inputA === 1 ? "#a78bfa" : "#374151"} 
                  strokeWidth="3.5" 
                  className={inputA === 1 ? "shadow-[0_0_8px_#8b5cf6]" : ""}
                />
                {/* Line B */}
                {gate !== "NOT" && (
                  <path 
                    d="M 50,150 L 100,150 L 100,120" 
                    fill="none" 
                    stroke={inputB === 1 ? "#a78bfa" : "#374151"} 
                    strokeWidth="3.5" 
                    className={inputB === 1 ? "shadow-[0_0_8px_#8b5cf6]" : ""}
                  />
                )}
                {/* Output line */}
                <path 
                  d="M 160,105 L 210,105" 
                  fill="none" 
                  stroke={gateOutput === 1 ? "#a78bfa" : "#374151"} 
                  strokeWidth="3.5" 
                />
              </svg>

              {/* Wire Inputs */}
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-10 z-10">
                {/* Input A */}
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => setInputA(inputA === 1 ? 0 : 1)}
                    className={`w-7 h-7 rounded-lg border font-mono font-bold text-xs select-none transition-all flex items-center justify-center ${
                      inputA === 1 
                        ? "bg-purple-600 text-white border-purple-400 shadow-[0_0_8px_rgba(139,92,246,0.5)]" 
                        : "bg-white/[0.02] border-white/[0.08] text-gray-500 hover:text-gray-300"
                    }`}
                  >
                    {inputA}
                  </button>
                  <span className="text-[8px] font-mono text-gray-500 mt-1 uppercase">INPUT A</span>
                </div>

                {/* Input B */}
                {gate !== "NOT" ? (
                  <div className="flex flex-col items-center">
                    <button
                      onClick={() => setInputB(inputB === 1 ? 0 : 1)}
                      className={`w-7 h-7 rounded-lg border font-mono font-bold text-xs select-none transition-all flex items-center justify-center ${
                        inputB === 1 
                          ? "bg-purple-600 text-white border-purple-400 shadow-[0_0_8px_rgba(139,92,246,0.5)]" 
                          : "bg-white/[0.02] border-white/[0.08] text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      {inputB}
                    </button>
                    <span className="text-[8px] font-mono text-gray-500 mt-1 uppercase">INPUT B</span>
                  </div>
                ) : (
                  <div className="w-7 h-7 flex-1 invisible" />
                )}
              </div>

              {/* Center Microchip Logic Gate Icon */}
              <div className="bg-purple-950/40 border-2 border-purple-500/50 rounded-xl px-4 py-2 text-center shadow-lg z-10">
                <span className="text-xs font-mono text-purple-300 tracking-wider block font-bold">{gate} Gate</span>
                <span className="text-[9px] font-mono text-gray-500 block uppercase tracking-widest mt-0.5">// Boolean unit</span>
              </div>

              {/* Light Bulb Output */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                <div className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                  gateOutput === 1 
                    ? "bg-purple-500 border-purple-400 text-purple-100 shadow-[0_0_15px_rgba(167,139,250,0.8)]" 
                    : "bg-gray-900 border-gray-700 text-gray-600"
                }`}>
                  💡
                </div>
                <span className="text-[8px] font-mono text-gray-500 mt-1 uppercase">OUT: {gateOutput}</span>
              </div>
            </div>

            {/* Selector list on the right */}
            <div className="md:col-span-6 space-y-3">
              <div>
                <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Select Logic Gate Module</label>
                <div className="grid grid-cols-2 gap-1 text-[11px] font-mono">
                  {["AND", "OR", "XOR", "NAND", "NOT"].map((g) => (
                    <button
                      key={g}
                      onClick={() => setGate(g as any)}
                      className={`py-1 rounded border transition-colors ${
                        gate === g
                          ? "bg-purple-500/20 border-purple-500 text-purple-300 font-bold"
                          : "bg-white/[0.02] border-white/[0.06] text-gray-400 hover:text-white"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Core Truth Table tracker */}
              <div className="bg-black/40 border border-white/[0.04] p-3 rounded-lg overflow-hidden">
                <span className="text-[9px] font-mono text-purple-300 uppercase tracking-wider block mb-1">Live Truth Table Stream ({gate}):</span>
                
                <div className="space-y-1 text-[10px] font-mono">
                  <div className="grid grid-cols-3 text-gray-500 border-b border-white/[0.04] pb-0.5 text-[8.5px] uppercase">
                    <span>In-A</span>
                    <span>In-B</span>
                    <span className="text-right">Out</span>
                  </div>

                  {truthTables[gate].map((row, idx) => {
                    const isActive = row.a === inputA && (gate === "NOT" ? true : row.b === inputB);
                    return (
                      <div 
                        key={idx} 
                        className={`grid grid-cols-3 py-0.5 px-1 rounded transition-colors ${
                          isActive 
                            ? "bg-purple-500/15 text-purple-300 font-bold border-l-2 border-purple-500 shadow-[inset_1px_0_0_#8b5cf6]" 
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        <span>{row.a}</span>
                        <span>{gate === "NOT" ? "—" : row.b}</span>
                        <span className="text-right font-bold">{row.out}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Python Bug squasher */}
        <div className="lg:col-span-5 flex flex-col border border-white/[0.06] bg-black/40 rounded-2xl p-5 relative overflow-hidden h-fit">
          <div className="flex items-center gap-2 mb-3">
            <Terminal className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-display font-medium text-purple-100">Python Syntax Debugger</h3>
          </div>
          <p className="text-xs text-gray-400 mb-4 leading-normal">
            A fellow student's Python algorithm is failing validation checks. Identify the comparison operator to fix the list indexing limit:
          </p>

          <div className="space-y-3">
            {/* Visual Editor block */}
            <div className="p-3 bg-[#050608] border border-white/[0.05] rounded-xl text-xs font-mono space-y-1.5 leading-relaxed">
              <span className="text-[10px] text-gray-500 block border-b border-white/[0.03] pb-1">// cyber_max.py</span>
              
              <div>
                <span className="text-blue-400 font-semibold">def</span> <span className="text-purple-400 font-semibold">find_max</span>(numbers):<br />
                &nbsp;&nbsp;largest = numbers[<span className="text-amber-400">0</span>]<br />
                &nbsp;&nbsp;<span className="text-blue-400 font-semibold">for</span> num <span className="text-blue-400 font-semibold">in</span> numbers:<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400 font-semibold">if</span> num &nbsp;
                
                {/* Embedded Select option inside code */}
                <select
                  value={bugCodeParam}
                  disabled={pythonStatus === "success"}
                  onChange={(e) => {
                    setBugCodeParam(e.target.value);
                    setPythonStatus("idle");
                  }}
                  className="bg-black/60 border border-white/[0.12] focus:border-purple-500 rounded text-purple-300 font-mono text-xs px-1 py-0.5 outline-none font-bold"
                >
                  <option value="">[??]</option>
                  <option value="<"> &lt; </option>
                  <option value=">"> &gt; </option>
                  <option value="=="> == </option>
                  <option value="+"> + </option>
                </select>
                &nbsp; largest:<br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;largest = num<br />
                &nbsp;&nbsp;<span className="text-blue-400 font-bold">return</span> largest
              </div>
            </div>

            {/* Actions triggers */}
            <div className="flex gap-2">
              <button
                onClick={executePythonBugtest}
                className="w-full py-1.5 px-3 bg-purple-600 hover:bg-purple-700 font-display font-medium rounded transition-colors text-xs text-white"
              >
                Run Debug Validation
              </button>
              <button
                onClick={() => {
                  setBugCodeParam("");
                  setPythonStatus("idle");
                  setPythonConsole([
                    "Python sandbox reset successfully.",
                    "Choose an editor option and click compile."
                  ]);
                }}
                className="p-1 px-2 border border-white/[0.08] text-gray-400 hover:text-white rounded"
                title="Reset Python Simulator"
              >
                <RotateCcw className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Mini Console Box */}
            <div className="bg-[#030406] border border-purple-950/30 p-2.5 rounded-lg text-[10px] font-mono h-24 max-h-24 overflow-y-auto leading-normal">
              {pythonConsole.map((line, i) => (
                <div key={i} className={
                  line.startsWith("👑") || line.startsWith("[PROCESS_COMPLETED]") ? "text-emerald-400 font-semibold" :
                  line.startsWith("❌") || line.startsWith("[RUNTIME_ERROR]") || line.startsWith("  File") ? "text-red-400" :
                  line.startsWith(">>>") ? "text-cyan-400" : "text-gray-500"
                }>
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
