/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Award, CheckCircle, AlertTriangle, ChevronRight, RefreshCw, 
  User, Check, MapPin, Printer, Sparkles, HelpCircle 
} from "lucide-react";
import { usePortfolio } from "../PortfolioContext";

export default function CyberQuiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [userScore, setUserScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Certificate Parameters State
  const [studentName, setStudentName] = useState("");
  const [certStyle, setCertStyle] = useState<"slate" | "purple" | "emerald">("purple");
  const [authority, setAuthority] = useState("Vidyalaya Club Leader"); // Principal or Club Leader

  const { quizzes } = usePortfolio();
  const currentQuestion = quizzes[currentIdx] || { id: 1, question: "No active question.", options: [], correctAnswer: 0, explanation: "" };

  const handleOptionClick = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isAnswered) return;
    setIsAnswered(true);

    if (selectedOption === currentQuestion.correctAnswer) {
      setUserScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentIdx + 1 < quizzes.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setUserScore(0);
    setQuizFinished(false);
    setStudentName("");
  };

  const getCertStyleClass = () => {
    switch (certStyle) {
      case "slate":
        return "from-slate-900 to-zinc-950 border-gray-500/45 shadow-[0_0_20px_rgba(255,255,255,0.05)]";
      case "emerald":
        return "from-emerald-950 via-gray-950 to-emerald-990 border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.1)]";
      default:
        // cosmic purple
        return "from-indigo-950 via-slate-950 to-purple-950 border-purple-500/40 shadow-[0_0_20px_rgba(139,92,246,0.15)]";
    }
  };

  const getCertBorderAccent = () => {
    switch (certStyle) {
      case "slate": return "border-gray-600";
      case "emerald": return "border-emerald-500/50";
      default: return "border-purple-500/50";
    }
  };

  const [printingCert, setPrintingCert] = useState(false);
  const [printSuccess, setPrintSuccess] = useState(false);

  const simulatePrinting = () => {
    setPrintingCert(true);
    setTimeout(() => {
      setPrintingCert(false);
      setPrintSuccess(true);
      setTimeout(() => setPrintSuccess(false), 4000);
    }, 2000);
  };

  return (
    <section id="cyber-badge-quiz" className="relative p-6 md:p-10 border-b border-white/[0.06] cyber-grid">
      <div className="absolute top-10 right-10 w-80 h-80 bg-purple-500/[0.03] rounded-full blur-3xl pointer-events-none"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-7xl mx-auto">
        {/* Left Hand: Cyber Trivia Console */}
        <div className="border border-white/[0.06] bg-black/40 rounded-2xl p-6 relative">
          <div className="flex items-center gap-2 mb-4 border-b border-white/[0.06] pb-3">
            <HelpCircle className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-display font-medium text-purple-100">Gamified Safe-Net Cadet Trivia</h3>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed mb-6">
            Demonstrate safe digital citizenship, and pass authentication parameters to unlock your customized **Cyber Club Expert Cadet Certificate**. Need 3+ correct responses to qualify.
          </p>

          <AnimatePresence mode="wait">
            {!quizFinished ? (
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4 text-xs"
              >
                {/* Question tracker */}
                <div className="flex justify-between items-center text-[10px] font-mono text-gray-500">
                  <span>UNIDAD QUESTION {currentIdx + 1} OF {quizzes.length}</span>
                  <span>CURRENT GRADE: {userScore} SCORES</span>
                </div>

                {/* Question body */}
                <h4 className="text-sm font-display font-bold text-gray-200 leading-snug">
                  {currentQuestion.question}
                </h4>

                {/* Options List */}
                <div className="space-y-2 mt-4 text-xs">
                  {currentQuestion.options.map((option, idx) => {
                    let btnStyle = "bg-white/[0.01] border-white/[0.05] text-gray-300 hover:bg-white/[0.03]";
                    
                    if (selectedOption === idx) {
                      btnStyle = "bg-purple-950/20 border-purple-500 text-purple-200 font-semibold";
                    }

                    if (isAnswered) {
                      if (idx === currentQuestion.correctAnswer) {
                        btnStyle = "bg-emerald-950/35 border-emerald-500 text-emerald-300 font-semibold";
                      } else if (selectedOption === idx) {
                        btnStyle = "bg-red-950/35 border-red-500 text-red-350";
                      } else {
                        btnStyle = "bg-white/[0.01] border-white/[0.03] text-gray-500 pointer-events-none";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isAnswered}
                        onClick={() => handleOptionClick(idx)}
                        className={`w-full p-3 rounded-xl border text-left leading-relaxed transition-all flex items-center gap-3 cursor-pointer ${btnStyle}`}
                      >
                        <span className="w-5 h-5 rounded-full bg-white/[0.04] text-[10px] font-mono flex items-center justify-center shrink-0 border border-white/[0.05]">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Navigation and validation triggers */}
                <div className="flex gap-2 pt-3 border-t border-white/[0.04] mt-5">
                  {!isAnswered ? (
                    <button
                      disabled={selectedOption === null}
                      onClick={handleSubmitAnswer}
                      className={`w-full py-2 rounded-xl text-xs font-display font-medium text-white transition-colors ${
                        selectedOption === null 
                          ? "bg-slate-800 text-gray-500 cursor-not-allowed border border-white/[0.03]"
                          : "bg-purple-600 hover:bg-purple-700 cursor-pointer shadow-md"
                      }`}
                    >
                      Authenticate Answer
                    </button>
                  ) : (
                    <button
                      onClick={handleNext}
                      className="w-full py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:to-indigo-700 text-white rounded-xl text-xs font-display font-medium transition-colors shadow-md flex items-center justify-center gap-1.5"
                    >
                      <span>{currentIdx + 1 === quizzes.length ? "Finish Quiz" : "Proceed to next sector"}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Explanation text */}
                <AnimatePresence>
                  {isAnswered && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="p-3 bg-black/60 rounded-xl border border-white/[0.03] text-[11px] leading-relaxed text-gray-400 mt-4 h-auto"
                    >
                      <span className="font-bold font-mono text-[9px] text-purple-400 uppercase block mb-1">§ Explanation review:</span>
                      {currentQuestion.explanation}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              // Quiz Finished Screen
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-6 space-y-4"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-600 text-white rounded-2xl flex items-center justify-center mx-auto shadow-md glow-purple">
                  <Award className="w-8 h-8" />
                </div>

                <div className="space-y-1">
                  <h4 className="text-base font-display font-bold text-gray-200">
                    Authentication Completed!
                  </h4>
                  <p className="text-xs text-gray-400">
                    Your Cyber Security Score: <strong className="text-purple-400 text-sm">{userScore} / {quizzes.length}</strong>
                  </p>
                </div>

                {userScore >= 3 ? (
                  <div className="p-4 bg-emerald-950/20 border border-emerald-500/30 rounded-xl text-xs leading-5 max-w-sm mx-auto">
                    <span className="font-bold text-emerald-400 block mb-1">🎉 SECURITY CREDENTIALS UNLOCKED!</span>
                    Your performance satisfies school administrative standards. Please type your name in the designer section to claim your certificate.
                  </div>
                ) : (
                  <div className="p-4 bg-red-950/20 border border-red-500/25 rounded-xl text-xs leading-5 max-w-sm mx-auto">
                    <span className="font-bold text-red-400 block mb-1">⚠️ INCORRECT VETTING SCORES</span>
                    Score is below 3 parameters. Review your correct safety principles and try again.
                  </div>
                )}

                <button
                  onClick={resetQuiz}
                  className="py-1.5 px-4 rounded border border-white/[0.08] hover:border-purple-500 bg-white/[0.01] hover:bg-purple-950/10 text-xs font-mono text-gray-300 transition-all flex items-center justify-center gap-1.5 mx-auto"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Restart Cybersecurity Quiz</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Hand: Interactive Holographic Certificate Maker */}
        <div className="border border-white/[0.06] bg-black/40 rounded-2xl p-6 relative flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4 border-b border-white/[0.06] pb-3">
              <Award className="w-5 h-5 text-purple-400" />
              <h3 className="text-base font-display font-medium text-purple-100">Holograph Certificate Customizer</h3>
            </div>

            {userScore >= 3 ? (
              <div className="space-y-4">
                {/* Inputs Name */}
                <div className="space-y-1 text-xs">
                  <label className="block text-[10px] font-mono text-gray-400 uppercase">Input Cadet's Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      maxLength={25}
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Type your name to sign..."
                      className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-purple-500 outline-none rounded-lg px-3 py-2 text-gray-200 text-xs font-mono"
                    />
                    <User className="absolute right-3 top-2.5 w-4 h-4 text-gray-600" />
                  </div>
                </div>

                {/* Theme Selector */}
                <div className="space-y-1 text-xs">
                  <label className="block text-[10px] font-mono text-gray-400 uppercase">Interactive Layout Theme</label>
                  <div className="grid grid-cols-3 gap-1">
                    {[
                      { id: "slate", label: "Industrial Gray" },
                      { id: "purple", label: "Cosmic Dark" },
                      { id: "emerald", label: "Binary Emerald" }
                    ].map((theme) => (
                      <button
                        key={theme.id}
                        onClick={() => setCertStyle(theme.id as any)}
                        className={`py-1 text-[10px] rounded font-mono border transition-colors ${
                          certStyle === theme.id
                            ? "bg-purple-500/20 border-purple-500 text-purple-300 font-bold"
                            : "bg-white/[0.01] border-white/[0.05] text-gray-400 hover:text-white"
                        }`}
                      >
                        {theme.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submitting Endorsement Authority */}
                <div className="space-y-1 text-xs">
                  <label className="block text-[10px] font-mono text-gray-400 uppercase">Endorsing School Authority</label>
                  <select
                    value={authority}
                    onChange={(e) => setAuthority(e.target.value)}
                    className="w-full bg-black border border-white/[0.08] rounded-lg px-3 py-1.5 text-gray-300 outline-none focus:border-purple-500"
                  >
                    <option value="Vidyalaya Club Leader">Cyber Club Leader (Mentor Sneha)</option>
                    <option value="Vidyalaya Principal Council">Principal (Council Dr. Ram Prasad)</option>
                    <option value="National Safety Board">National Digital Liaison</option>
                  </select>
                </div>

                {/* Micro Certificate visual representation card markup */}
                <div className={`p-5 rounded-2xl border bg-gradient-to-br ${getCertStyleClass()} relative overflow-hidden flex flex-col justify-between text-center min-h-[220px]`}>
                  {/* Outer decorative borders mapping */}
                  <div className={`absolute inset-2 border ${getCertBorderAccent()} opacity-30 rounded-lg pointer-events-none`}></div>
                  
                  {/* Minimal details visual layout grids */}
                  <div className="text-[7px] font-mono text-gray-400 uppercase flex justify-between absolute inset-x-4 top-3">
                    <span>PM SHRI NATIONAL INITIATIVE</span>
                    <span>VERIFY_SERIAL: C83-PSV</span>
                  </div>

                  <div className="mt-4">
                    <span className="text-[10px] tracking-widest font-display text-white italic font-bold">
                      Hologram Certificate of Accomplishment
                    </span>
                    <p className="text-[8px] font-mono text-gray-400 mt-0.5">PM Shri Vidyalaya Cyber Club Cohort</p>
                  </div>

                  {/* Student Name */}
                  <div className="my-3 py-1.5 border-y border-white/[0.03]">
                    <h5 className="text-[14px] font-display font-extrabold tracking-wide uppercase text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-400">
                      {studentName || "CADET APPRENTICE"}
                    </h5>
                    <p className="text-[7.5px] font-sans text-gray-300 mt-1">
                      Successfully cleared the digital security matrices of safe cybersecurity.
                    </p>
                  </div>

                  {/* Seals QR Code details */}
                  <div className="flex justify-between items-end">
                    {/* Verification mockup */}
                    <div className="bg-white p-0.5 rounded">
                      {/* Fake tiny QR matrix */}
                      <div className="w-5 h-5 bg-black rounded" title="Authentic Security QR Link"></div>
                    </div>

                    <div className="text-[7.5px] font-mono text-gray-400">
                      <span className="block border-b border-white/[0.06] pb-0.5 font-bold uppercase">{authority}</span>
                      <span className="text-[6.5px]">Endorsement Representative</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={simulatePrinting}
                  disabled={printingCert}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 text-xs bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white rounded-lg font-display font-medium transition-all shadow-md active:scale-98"
                >
                  <Printer className="w-4 h-4" />
                  <span>{printingCert ? "Transmitting digital parameters..." : "Print Official Cadet PDF"}</span>
                </button>

                {/* Printable Notification Alert */}
                <AnimatePresence>
                  {printSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="p-3 bg-emerald-950/20 border border-emerald-500/30 rounded-xl text-[10.5px] text-gray-300 leading-normal flex gap-2"
                    >
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div>
                        <span className="font-semibold text-emerald-400 block pb-0.5">Exportation Accomplished!</span>
                        Digital validation key was stamped successfully to <code className="font-mono text-emerald-300">cyber_expert_certificate.pdf</code>.
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center text-xs space-y-3">
                <div className="w-12 h-12 bg-white/[0.01] border border-white/[0.05] rounded-xl flex items-center justify-center text-gray-500">
                  🔒
                </div>
                <div>
                  <h4 className="font-display font-medium text-gray-300">Workspace is Currently Locked</h4>
                  <p className="text-[11px] text-gray-500 max-w-xs mt-1">
                    Your safe digital citizenship performance parameter is below 3. Finish the left trivia module to prove expert safety levels.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
