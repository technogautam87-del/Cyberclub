/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldAlert, MailWarning, Lock, KeyRound, Users, 
  CheckCircle, AlertTriangle, ChevronRight, Eye, ShieldCheck, 
  ShieldX, UserCheck, Flame, RefreshCw, Key 
} from "lucide-react";
import { PHISHING_EMAILS } from "../data";

export default function CyberSentinels() {
  const [inboxEmails, setInboxEmails] = useState(PHISHING_EMAILS);
  const [currentEmailIdx, setCurrentEmailIdx] = useState(0);
  const [actionDone, setActionDone] = useState(false); // Has flagged/vetted this turn
  const [isUserCorrect, setIsUserCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [totalEvaluated, setTotalEvaluated] = useState(0);

  // Email state variables
  const currentEmail = inboxEmails[currentEmailIdx];

  // Password test state
  const [testPassword, setTestPassword] = useState("");
  const [crackTime, setCrackTime] = useState("Too Short");
  const [pwdStrength, setPwdStrength] = useState(0); // 0 to 4
  const [pwdMetrics, setPwdMetrics] = useState({
    length: false,
    upper: false,
    lower: false,
    number: false,
    special: false
  });

  // Calculate Password Strength
  useEffect(() => {
    const len = testPassword.length;
    const hasUpper = /[A-Z]/.test(testPassword);
    const hasLower = /[a-z]/.test(testPassword);
    const hasNumber = /[0-9]/.test(testPassword);
    const hasSpecial = /[^A-Za-z0-9]/.test(testPassword);

    const metrics = {
      length: len >= 12,
      upper: hasUpper,
      lower: hasLower,
      number: hasNumber,
      special: hasSpecial
    };
    setPwdMetrics(metrics);

    if (len === 0) {
      setCrackTime("Not Entered");
      setPwdStrength(0);
      return;
    }

    let rawScore = 0;
    if (len >= 6) rawScore += 1;
    if (len >= 12) rawScore += 1;
    if (hasUpper && hasLower) rawScore += 1;
    if (hasNumber) rawScore += 1;
    if (hasSpecial) rawScore += 1;

    // Constrain strength to 0-4
    const scoreVal = Math.min(4, Math.floor(rawScore * 0.8));
    setPwdStrength(scoreVal);

    // Calculate cracking text
    if (len < 6) {
      setCrackTime("0.001 microseconds (Instant Brute Force)");
    } else if (scoreVal <= 1) {
      setCrackTime("~1.2 seconds (Simple dictionary attack)");
    } else if (scoreVal === 2) {
      setCrackTime("~4.8 hours (Online credentials throttling)");
    } else if (scoreVal === 3) {
      setCrackTime("~3.8 months (Standard GPU desktop cracker)");
    } else {
      setCrackTime("42 Trillion Centuries (NIST High-Enforcement Standard)");
    }
  }, [testPassword]);

  const handleTriage = (userFlagsPhishing: boolean) => {
    if (actionDone) return;

    const correct = currentEmail.isPhishing === userFlagsPhishing;
    setIsUserCorrect(correct);
    setActionDone(true);
    setTotalEvaluated(prev => prev + 1);
    if (correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextEmail = () => {
    setActionDone(false);
    setIsUserCorrect(null);
    setCurrentEmailIdx((prev) => (prev + 1) % inboxEmails.length);
  };

  const resetEmailSim = () => {
    setCurrentEmailIdx(0);
    setScore(0);
    setTotalEvaluated(0);
    setActionDone(false);
    setIsUserCorrect(null);
  };

  return (
    <section id="section-cyber" className="relative p-6 md:p-10 border-b border-white/[0.06] cyber-grid">
      <div className="absolute top-0 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header Banner */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 text-white shadow-lg glow-cyan">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs font-mono font-semibold tracking-wider text-cyan-400 uppercase">Block 02 // Security Perimeter</span>
            <h2 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-300 to-indigo-400">
              Cyber Sentinels
            </h2>
          </div>
        </div>
        <p className="text-gray-400 text-base max-w-3xl font-sans mt-2">
          Defending our digital ecosystem through cryptographic vetting, phishing audits, and active network hygiene.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Phishing Email Arena */}
        <div className="lg:col-span-7 flex flex-col border border-white/[0.06] bg-black/40 rounded-2xl p-5 relative overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between mb-4 border-b border-white/[0.06] pb-3">
            <div className="flex items-center gap-2">
              <MailWarning className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-display font-medium text-cyan-100">Inbox Phishing Firewall Simulation</h3>
            </div>
            <div className="flex items-center gap-2 bg-cyan-950/20 px-2.5 py-1 rounded-full border border-cyan-500/20">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="text-[10px] font-mono text-cyan-300 font-semibold">Triage Score: {score}/{totalEvaluated}</span>
            </div>
          </div>

          {/* Email View Card */}
          <div className="bg-white/[0.01] border border-white/[0.05] rounded-xl p-4 mb-4 relative">
            <div className="space-y-1.5 text-xs text-gray-400 border-b border-white/[0.04] pb-2 mb-3">
              <div className="flex justify-between">
                <span><strong className="text-gray-300 font-mono">FROM:</strong> {currentEmail.sender} &lt;<span className="text-cyan-400 font-mono">{currentEmail.senderEmail}</span>&gt;</span>
                <span className="font-mono text-gray-500 text-[10px]">VERIFY_LOG #4023</span>
              </div>
              <div><strong className="text-gray-300 font-mono">SUBJECT:</strong> <span className="text-gray-200 font-medium">{currentEmail.subject}</span></div>
              <div><strong className="text-gray-300 font-mono">TO:</strong> <span className="text-gray-400">club-cadet@pmshrividyalaya.edu.in</span></div>
            </div>

            {/* Body */}
            <div className="text-xs text-gray-300 whitespace-pre-wrap font-mono leading-relaxed bg-black/30 p-3 rounded-lg max-h-48 overflow-y-auto">
              {currentEmail.body}
            </div>
          </div>

          {/* User Interactive Option Selectors */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <button
              disabled={actionDone}
              onClick={() => handleTriage(true)}
              className={`py-2 px-4 rounded-xl border flex items-center justify-center gap-2 font-display font-medium text-xs transition-all active:scale-98 ${
                actionDone 
                  ? "bg-white/[0.01] text-gray-400 border-white/[0.05] cursor-not-allowed" 
                  : "bg-red-950/20 hover:bg-red-900/30 border-red-500/40 hover:border-red-500 hover:shadow-[0_0_12px_rgba(239,68,68,0.15)] text-red-300"
              }`}
            >
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Flag as Phishing</span>
            </button>

            <button
              disabled={actionDone}
              onClick={() => handleTriage(false)}
              className={`py-2 px-4 rounded-xl border flex items-center justify-center gap-2 font-display font-medium text-xs transition-all active:scale-98 ${
                actionDone 
                  ? "bg-white/[0.01] text-gray-400 border-white/[0.05] cursor-not-allowed" 
                  : "bg-emerald-950/20 hover:bg-emerald-900/30 border-emerald-500/40 hover:border-emerald-500 hover:shadow-[0_0_12px_rgba(16,185,129,0.15)] text-emerald-300"
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Vet as Legitimate</span>
            </button>
          </div>

          {/* Audit Results Panel */}
          <AnimatePresence mode="wait">
            {actionDone && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className={`p-4 rounded-xl border text-xs leading-relaxed overflow-hidden ${
                  isUserCorrect 
                    ? "bg-emerald-950/20 border-emerald-500/30 text-emerald-300" 
                    : "bg-amber-950/20 border-amber-500/30 text-amber-300"
                }`}
              >
                <div className="flex items-center gap-2 mb-2 font-bold font-display">
                  {isUserCorrect ? (
                    <>
                      <ShieldCheck className="w-5 h-5 text-emerald-400" />
                      <span>THREAT MUTED // ACCURATE DETECT</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-5 h-5 text-amber-500 animate-bounce" />
                      <span>SECURITY GAP BYPASSED // ANALYTIC ERROR</span>
                    </>
                  )}
                </div>

                <p className="text-gray-300 mb-2 font-sans">
                  {currentEmail.explanation}
                </p>

                <div className="mt-3 bg-black/40 p-2.5 rounded-lg border border-white/[0.03] space-y-1">
                  <div className="text-[10px] font-mono font-bold tracking-wider text-gray-400 uppercase">Clues & Flag Triggers:</div>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {currentEmail.clues.map((clue, i) => (
                      <span key={i} className={`px-2 py-0.5 rounded text-[9px] font-mono ${isUserCorrect ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" : "bg-amber-500/10 border border-amber-500/20 text-amber-400"}`}>
                        🔎 {clue}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={handleNextEmail}
                    className="py-1.5 px-3 rounded bg-cyan-600 hover:bg-cyan-700 font-display font-semibold transition-colors text-white"
                  >
                    Next Email in Queue
                  </button>
                  <button
                    onClick={resetEmailSim}
                    className="p-1 px-2 border border-white/[0.08] hover:border-cyan-500 rounded text-gray-400 hover:text-white transition-colors"
                    title="Reset Simulator Stats"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Password Strength Auditor */}
        <div className="lg:col-span-5 flex flex-col border border-white/[0.06] bg-black/40 rounded-2xl p-5 relative overflow-hidden h-fit">
          <div className="flex items-center gap-2 mb-4">
            <Lock className="w-5 h-5 text-cyan-400 animate-pulse" />
            <h3 className="text-base font-display font-medium text-cyan-100">Pass-Fortress Auditor</h3>
          </div>

          <p className="text-xs text-gray-400 leading-normal mb-4">
            Passkeys undergo automated client-side evaluation according to National Institute of Standards criteria. Check crack metrics in real time.
          </p>

          <div className="space-y-4 text-xs">
            {/* Input Field */}
            <div className="relative">
              <input
                type="text"
                value={testPassword}
                onChange={(e) => setTestPassword(e.target.value)}
                placeholder="Type test password here..."
                maxLength={40}
                className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-cyan-500 outline-none rounded-lg px-3 py-2 text-gray-200 text-xs font-mono pr-8"
              />
              <Key className="absolute right-3 top-2.5 w-4 h-4 text-gray-500" />
            </div>

            {/* Multi-layered Strength Indicator */}
            <div>
              <div className="flex justify-between text-[10px] font-mono text-gray-400 mb-1 leading-none uppercase">
                <span>Shield Strength Matrix</span>
                <span className={`font-bold uppercase ${
                  pwdStrength === 0 ? "text-red-400" :
                  pwdStrength <= 1 ? "text-orange-400" :
                  pwdStrength === 2 ? "text-amber-400" :
                  pwdStrength === 3 ? "text-yellow-400" : "text-emerald-400"
                }`}>
                  {pwdStrength === 0 ? "Critical Weakness" :
                   pwdStrength <= 1 ? "Insecure" :
                   pwdStrength === 2 ? "Medium Guard" :
                   pwdStrength === 3 ? "Highly Secure" : "Fortress Grade"}
                </span>
              </div>
              
              {/* Colored Segment Bars */}
              <div className="grid grid-cols-4 gap-1.5 mt-1">
                <div className={`h-1.5 rounded-full transition-all ${pwdStrength >= 1 ? "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.3)]" : "bg-white/[0.06]"}`} />
                <div className={`h-1.5 rounded-full transition-all ${pwdStrength >= 2 ? "bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.3)]" : "bg-white/[0.06]"}`} />
                <div className={`h-1.5 rounded-full transition-all ${pwdStrength >= 3 ? "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.3)]" : "bg-white/[0.06]"}`} />
                <div className={`h-1.5 rounded-full transition-all ${pwdStrength >= 4 ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]" : "bg-white/[0.06]"}`} />
              </div>
            </div>

            {/* Crack Time Prediction Widget */}
            <div className="bg-black/40 border border-white/[0.04] p-3 rounded-lg text-xs leading-5">
              <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest block mb-1">Decryption / Crack Time:</span>
              <code className="font-mono text-cyan-300 font-bold text-sm block tracking-tight leading-none text-ellipsis overflow-hidden">
                {crackTime}
              </code>
            </div>

            {/* NIST Standard Audit Rules */}
            <div className="space-y-2 border-t border-white/[0.06] pt-3 text-[11px]">
              <span className="font-mono text-[9px] text-gray-400 uppercase tracking-wider block mb-1">Defense Matrix Compliance:</span>
              
              <div className="flex items-center gap-2">
                <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[10px] ${pwdMetrics.length ? "bg-emerald-500/20 text-emerald-400" : "bg-white/[0.04] text-gray-500"}`}>
                  ✓
                </div>
                <span className={pwdMetrics.length ? "text-gray-300 font-medium" : "text-gray-500"}>Contains 12+ characters (Passphrase)</span>
              </div>

              <div className="flex items-center gap-2">
                <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[10px] ${pwdMetrics.upper && pwdMetrics.lower ? "bg-emerald-500/20 text-emerald-400" : "bg-white/[0.04] text-gray-500"}`}>
                  ✓
                </div>
                <span className={pwdMetrics.upper && pwdMetrics.lower ? "text-gray-300 font-medium" : "text-gray-500"}>Uppercase (A-Z) & Lowercase (a-z)</span>
              </div>

              <div className="flex items-center gap-2">
                <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[10px] ${pwdMetrics.number ? "bg-emerald-500/20 text-emerald-400" : "bg-white/[0.04] text-gray-500"}`}>
                  ✓
                </div>
                <span className={pwdMetrics.number ? "text-gray-300 font-medium" : "text-gray-500"}>Contains numeric registers (0-9)</span>
              </div>

              <div className="flex items-center gap-2">
                <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[10px] ${pwdMetrics.special ? "bg-emerald-500/20 text-emerald-400" : "bg-white/[0.04] text-gray-500"}`}>
                  ✓
                </div>
                <span className={pwdMetrics.special ? "text-gray-300 font-medium" : "text-gray-500"}>Contains special characters (@, #, !, $)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
