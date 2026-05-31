/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Cpu, Radio, Lightbulb, FlameKindling, Wrench, 
  Play, Download, Power, HelpCircle, RefreshCw, 
  Terminal, CheckCircle2, RefreshCcw, Wifi 
} from "lucide-react";
import { usePortfolio } from "../PortfolioContext";

export default function HardwareHackers() {
  const { blocks } = usePortfolio();
  const blockData = blocks.find((b) => b.id === "hardware")!;
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null);

  // Arduino Blink State
  const [blinkDelay, setBlinkDelay] = useState(1000); // 200 ms, 1000 ms, 3000 ms
  const [ledColor, setLedColor] = useState<"red" | "cyan" | "emerald" | "amber" | "purple">("amber");
  const [isCompiling, setIsCompiling] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    "Terminal initialized. System status: STANDBY",
    "Enter parameters and click 'Compile & Flash Firmware' to boot hardware loop."
  ]);
  const [ledPulse, setLedPulse] = useState(false);
  const [powerOn, setPowerOn] = useState(true);

  // Custom logging simulations
  const runFirmwareBuild = () => {
    setIsCompiling(true);
    setLedPulse(false);
    setLogs((prev) => [
      ...prev,
      `[CRITICAL] Starting compiler for Arduino ATMega328p...`,
      `[COMPILE] Injecting register bindings for DIGITAL_PIN 13...`,
      `[COMPILE] Linking delay value: ${blinkDelay}ms with LED_COLOR = ${ledColor.toUpperCase()}...`
    ]);

    setTimeout(() => {
      setLogs((prev) => [
        ...prev,
        `[BINARY] 1,402 bytes compiled (4% of flash memory utilized)`,
        `[UPLOAD] Writing bootsystem protocol registers...`,
        `[SUCCESS] Upload verified! Starting program loop...`
      ]);
      setIsCompiling(false);
      setLedPulse(true);
    }, 2000);
  };

  // Pulse loop mimicking blinkDelay
  useEffect(() => {
    if (!ledPulse || !powerOn) return;

    const interval = setInterval(() => {
      const element = document.getElementById("virtual-led");
      if (element) {
        element.classList.toggle("opacity-100");
        element.classList.toggle("opacity-20");
      }
    }, blinkDelay);

    return () => clearInterval(interval);
  }, [ledPulse, blinkDelay, ledColor, powerOn]);

  const getLedGlowColor = () => {
    if (!powerOn) return "bg-gray-800 text-gray-900 border-gray-900 shadow-none";
    switch (ledColor) {
      case "red":
        return "bg-red-500 border-red-400 shadow-[0_0_20px_rgba(239,68,68,0.8)]";
      case "cyan":
        return "bg-cyan-500 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.8)]";
      case "emerald":
        return "bg-emerald-500 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.8)]";
      case "purple":
        return "bg-purple-500 border-purple-400 shadow-[0_0_20px_rgba(139,92,246,0.8)]";
      default:
        return "bg-amber-500 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.8)]";
    }
  };

  // Wire Game State
  const [wiringChoices, setWiringChoices] = useState({
    VCC: "",
    GND: "",
    SIGNAL: ""
  });
  const [wireScoreMessage, setWireScoreMessage] = useState("");

  const checkWiring = () => {
    if (wiringChoices.VCC === "5V" && wiringChoices.GND === "GND" && wiringChoices.SIGNAL === "D9_PWM") {
      setWireScoreMessage("⚡ EXQUISITE SETUP! Circuit is fully closed and safely integrated with digital regulators.");
    } else {
      setWireScoreMessage("⚠️ ALIGNMENT MISMATCH: Review wire routes to prevent short circuits or dead signals.");
    }
  };

  const resetWiring = () => {
    setWiringChoices({ VCC: "", GND: "", SIGNAL: "" });
    setWireScoreMessage("");
  };

  return (
    <section id="section-hardware" className="relative p-6 md:p-10 border-b border-white/[0.06] cyber-grid">
      <div className="absolute top-0 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header Banner */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500 to-red-650 text-white shadow-lg glow-orange">
            <Cpu className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs font-mono font-semibold tracking-wider text-orange-400 uppercase">Block 04 // Physical Prototyping</span>
            <h2 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-rose-400">
              {blockData.title}
            </h2>
          </div>
        </div>
        <p className="text-gray-400 text-base max-w-3xl font-sans mt-2">
          {blockData.tagline}
        </p>
      </div>

      {/* Grid of Interactivity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Arduino blink simulator */}
        <div className="lg:col-span-7 flex flex-col border border-white/[0.06] bg-black/40 rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4 border-b border-white/[0.06] pb-3">
            <div className="flex items-center gap-2">
              <Radio className="w-5 h-5 text-orange-400 animate-pulse" />
              <h3 className="text-base font-display font-medium text-orange-100">Virtual Breadboard / Pin-13 Led Controller</h3>
            </div>
            
            <button
              onClick={() => {
                setPowerOn(!powerOn);
                setLogs(prev => [...prev, `[POWER] Hardware system toggled: ${!powerOn ? "ON" : "OFF"}`]);
              }}
              className={`p-1.5 px-3 rounded-lg border text-xs font-mono flex items-center gap-1.5 transition-all outline-none ${
                powerOn 
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                  : "bg-red-500/15 border-red-500/40 text-red-300"
              }`}
            >
              <Power className="w-3.5 h-3.5" />
              <span>{powerOn ? "H/W Power: ON" : "H/W Power: OFF"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Control Panel Parameters */}
            <div className="md:col-span-5 space-y-4 text-xs">
              {/* Delay Selector */}
              <div>
                <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Delay Register Loop</label>
                <div className="grid grid-cols-3 gap-1">
                  {[
                    { val: 200, label: "200ms (Strobe)" },
                    { val: 1000, label: "1000ms (Standard)" },
                    { val: 3000, label: "3000ms (Calm)" },
                  ].map((item) => (
                    <button
                      key={item.val}
                      onClick={() => {
                        setBlinkDelay(item.val);
                        setLogs(prev => [...prev, `[CONFIG] Set LED blink interval to ${item.val}ms`]);
                      }}
                      className={`py-1 text-[9px] font-mono rounded border transition-colors ${
                        blinkDelay === item.val
                          ? "bg-orange-500/20 border-orange-500 text-orange-300"
                          : "bg-white/[0.01] border-white/[0.05] text-gray-500 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Picker */}
              <div>
                <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">RGB Diode Color Selection</label>
                <div className="grid grid-cols-5 gap-1">
                  {[
                    { id: "red", label: "Red", bg: "bg-red-500" },
                    { id: "cyan", label: "Cyan", bg: "bg-cyan-500" },
                    { id: "emerald", label: "Green", bg: "bg-emerald-500" },
                    { id: "amber", label: "Amber", bg: "bg-amber-500" },
                    { id: "purple", label: "Violet", bg: "bg-purple-500" },
                  ].map((color) => (
                    <button
                      key={color.id}
                      onClick={() => {
                        setLedColor(color.id as any);
                        setLogs(prev => [...prev, `[CONFIG] RGB color configuration set to ${color.id.toUpperCase()}`]);
                      }}
                      className={`py-1 text-[9px] font-mono rounded border flex flex-col items-center gap-1 transition-colors ${
                        ledColor === color.id
                          ? "bg-orange-500/20 border-orange-500 text-orange-300"
                          : "bg-white/[0.01] border-white/[0.05] text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full ${color.bg}`} />
                      <span>{color.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sample Embedded Code Block Markup */}
              <div className="bg-[#050608] border border-white/[0.04] p-2.5 rounded-lg text-[10px] font-mono space-y-1">
                <span className="text-gray-500 block text-[9px] uppercase tracking-wider">// ARDUINO EMBEDDED SOURCE //</span>
                <div>
                  <span className="text-orange-400">void</span> <span className="text-blue-400 font-bold">setup</span>() &#123;<br />
                  &nbsp;&nbsp;<span className="text-cyan-400">pinMode</span>(<span className="text-yellow-400">13</span>, <span className="text-emerald-400">OUTPUT</span>);<br />
                  &#125;<br />
                  <span className="text-orange-400">void</span> <span className="text-blue-400 font-bold">loop</span>() &#123;<br />
                  &nbsp;&nbsp;<span className="text-cyan-400">digitalWrite</span>(<span className="text-yellow-400">13</span>, <span className="text-emerald-400">HIGH</span>);<br />
                  &nbsp;&nbsp;<span className="text-cyan-400">delay</span>(<span className="text-orange-300 font-semibold">{blinkDelay}</span>);<br />
                  &nbsp;&nbsp;<span className="text-cyan-400">digitalWrite</span>(<span className="text-yellow-400">13</span>, <span className="text-emerald-400">LOW</span>);<br />
                  &nbsp;&nbsp;<span className="text-cyan-400">delay</span>(<span className="text-orange-300 font-semibold">{blinkDelay}</span>);<br />
                  &#125;
                </div>
              </div>

              <button
                disabled={isCompiling || !powerOn}
                onClick={runFirmwareBuild}
                className={`w-full py-2 px-3 rounded-lg text-xs font-display font-medium text-white transition-all shadow-md active:scale-98 flex items-center justify-center gap-1.5 ${
                  !powerOn 
                    ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-white/[0.03]"
                    : "bg-gradient-to-r from-orange-500 to-red-600 hover:to-red-700 hover:shadow-[0_0_12px_rgba(249,115,22,0.25)]"
                }`}
              >
                <Cpu className="w-4 h-4 shrink-0" />
                <span>{isCompiling ? "Compilation in progress..." : "Compile & Flash Firmware"}</span>
              </button>
            </div>

            {/* Arduino visual and hardware logs */}
            <div className="md:col-span-7 flex flex-col gap-4">
              {/* Virtual micro-board representations */}
              <div className="bg-gradient-to-b from-teal-950/20 to-lime-950/10 border border-emerald-500/20 rounded-xl p-5 relative overflow-hidden flex flex-col items-center justify-center h-48">
                {/* Circuit Grid */}
                <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none"></div>

                {/* Simulated Wire Line graphics */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                  <path d="M 40,30 L 120,30 L 120,100" fill="none" stroke="#f97316" strokeWidth="2" strokeDasharray="3,3" />
                  <path d="M 180,30 L 140,30 L 140,100" fill="none" stroke="#22d3ee" strokeWidth="2" />
                  <path d="M 240,40 L 240,110" fill="none" stroke="#10b981" strokeWidth="1" />
                </svg>

                {/* The Virtual Microcontroller chip */}
                <div className="bg-emerald-900 border border-emerald-400/30 rounded-lg p-3 w-40 relative shadow-lg text-center flex flex-col items-center select-none">
                  {/* Microcontroller details */}
                  <span className="text-[7.5px] font-mono text-emerald-300 font-bold tracking-widest leading-none block mb-1">ATMEL 328P</span>
                  <div className="w-full h-4 bg-black/60 rounded flex items-center justify-between px-1.5 gap-0.5 mb-1.5">
                    {[1,2,3,4,5,6,7,2,3,4,5].map((x, i) => (
                      <span key={i} className="w-1 h-1 bg-gray-600 rounded-sm"></span>
                    ))}
                  </div>
                  <span className="text-[10px] font-display font-medium text-white italic">PM SHRI Arduino v1</span>
                  
                  {/* Running state signal light */}
                  <span className={`absolute top-2 right-2 w-2 h-2 rounded-full ${powerOn && ledPulse ? "bg-emerald-400" : "bg-gray-600"} transition-colors`}></span>
                </div>

                {/* Floating Board Resistor & Pin-13 LED Link */}
                <div className="mt-4 flex items-center gap-4 bg-black/40 px-3 py-2 rounded-lg border border-white/[0.04]">
                  {/* Digital pin indicators */}
                  <div className="text-[9px] font-mono text-gray-500 text-center">
                    <span className="text-gray-400 block border-b border-white/[0.04] pb-0.5">PIN 13 REGISTER</span>
                    <span className="text-orange-400 font-semibold">{powerOn && ledPulse ? "PWM OUTPUT" : "INPUT REQ"}</span>
                  </div>

                  {/* Pulsating Led Indicator */}
                  <div className="flex flex-col items-center">
                    <div 
                      id="virtual-led"
                      className={`w-4 h-4 rounded-full border transition-all duration-100 ${getLedGlowColor()}`}
                    />
                    <span className="text-[8px] font-mono text-gray-500 mt-1 uppercase">D13_LED</span>
                  </div>
                </div>
              </div>

              {/* Console Logs Terminal */}
              <div className="flex-1 flex flex-col bg-[#050608] border border-orange-950/20 rounded-xl overflow-hidden min-h-[140px] max-h-[140px]">
                <div className="bg-white/[0.02] border-b border-white/[0.06] px-3 py-1.5 flex justify-between items-center text-[10px] font-mono text-gray-400">
                  <span className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-orange-400" /> CLI Compiler Logs</span>
                  <span>Port: USB0_COM9</span>
                </div>
                {/* Console Logs Body */}
                <div className="p-3 overflow-y-auto text-[10px] font-mono text-gray-400 space-y-1">
                  {logs.map((log, i) => (
                    <div key={i} className={
                      log.startsWith("[SUCCESS]") ? "text-emerald-400 font-semibold" :
                      log.startsWith("[BINARY]") ? "text-cyan-400" :
                      log.startsWith("[CRITICAL]") ? "text-red-400" : "text-gray-500"
                    }>
                      &gt; {log}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wire Pin-Matcher Game */}
        <div className="lg:col-span-5 flex flex-col border border-white/[0.06] bg-black/40 rounded-2xl p-5 relative overflow-hidden h-fit">
          <div className="flex items-center gap-2 mb-3">
            <Wrench className="w-5 h-5 text-orange-400" />
            <h3 className="text-base font-display font-medium text-orange-100">Smart Map Wire Connector</h3>
          </div>
          <p className="text-xs text-gray-400 mb-4 leading-normal">
            To query data securely from a sonar ping mechanism or continuous thermal clock, assign appropriate lines on your micro-shield module:
          </p>

          <div className="space-y-4 text-xs font-mono">
            {/* VCC Wire */}
            <div className="flex items-center justify-between bg-white/[0.01] p-2 rounded-lg border border-white/[0.04]">
              <span className="text-red-400 font-semibold flex items-center gap-1">🔴 Resistor Input (VCC)</span>
              <select
                value={wiringChoices.VCC}
                onChange={(e) => setWiringChoices({ ...wiringChoices, VCC: e.target.value })}
                className="bg-black border border-white/[0.08] rounded px-2 py-1 text-gray-300 outline-none focus:border-orange-500 text-[11px]"
              >
                <option value="">-- Connect Pin --</option>
                <option value="5V">5V Supply Pin</option>
                <option value="GND">Ground Terminal (GND)</option>
                <option value="D9_PWM">Digital Pin 9 (PWM)</option>
              </select>
            </div>

            {/* GND Wire */}
            <div className="flex items-center justify-between bg-white/[0.01] p-2 rounded-lg border border-white/[0.04]">
              <span className="text-gray-400 font-semibold flex items-center gap-1">⚫ Ground Route (GND)</span>
              <select
                value={wiringChoices.GND}
                onChange={(e) => setWiringChoices({ ...wiringChoices, GND: e.target.value })}
                className="bg-black border border-white/[0.08] rounded px-2 py-1 text-gray-300 outline-none focus:border-orange-500 text-[11px]"
              >
                <option value="">-- Connect Pin --</option>
                <option value="5V">5V Supply Pin</option>
                <option value="GND">Ground Terminal (GND)</option>
                <option value="D9_PWM">Digital Pin 9 (PWM)</option>
              </select>
            </div>

            {/* Signal Route Wire */}
            <div className="flex items-center justify-between bg-white/[0.01] p-2 rounded-lg border border-white/[0.04]">
              <span className="text-yellow-400 font-semibold flex items-center gap-1">🟡 Trigger Pulse (SIGNAL)</span>
              <select
                value={wiringChoices.SIGNAL}
                onChange={(e) => setWiringChoices({ ...wiringChoices, SIGNAL: e.target.value })}
                className="bg-black border border-white/[0.08] rounded px-2 py-1 text-gray-300 outline-none focus:border-orange-500 text-[11px]"
              >
                <option value="">-- Connect Pin --</option>
                <option value="5V">5V Supply Pin</option>
                <option value="GND">Ground Terminal (GND)</option>
                <option value="D9_PWM">Digital Pin 9 (PWM)</option>
              </select>
            </div>

            {/* Check Wiring Actions */}
            <div className="flex gap-2.5 pt-2 border-t border-white/[0.06]">
              <button
                onClick={checkWiring}
                className="w-full py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded font-display font-medium transition-colors"
              >
                Safeguard & Check Wiring
              </button>
              <button
                onClick={resetWiring}
                className="p-1 px-2 border border-white/[0.08] text-gray-400 hover:text-white rounded"
                title="Disconnect all wires"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Verification message */}
            <AnimatePresence mode="wait">
              {wireScoreMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className={`p-3 rounded-lg border text-[11px] leading-relaxed ${
                    wireScoreMessage.includes("EXQUISITE") 
                      ? "bg-emerald-950/20 border-emerald-500/30 text-emerald-300"
                      : "bg-amber-950/20 border-amber-500/30 text-amber-300"
                  }`}
                >
                  {wireScoreMessage}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
