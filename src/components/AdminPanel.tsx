/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Settings, Lock, Unlock, Sliders, Plus, Edit3, Trash2, 
  RefreshCw, FileCode, Save, RotateCcw, KeyRound, Check, X, 
  AlertTriangle, Database, Video, Shield, Code, Palette, 
  HelpCircle, Layers, Cpu, Binary, ArrowRight, Eye, Layout, Info, ChevronDown
} from "lucide-react";
import { usePortfolio } from "../PortfolioContext";
import { ActivityBlock, Activity, ProjectItem, QuizQuestion } from "../types";

interface CollapsibleSectionProps {
  title: string;
  icon: React.ComponentType<any>;
  isOpen: boolean;
  onToggle: () => void;
  badge?: string;
  children: React.ReactNode;
}

function CollapsibleSection({ title, icon: Icon, isOpen, onToggle, badge, children }: CollapsibleSectionProps) {
  return (
    <div className="border border-white/[0.05] bg-[#0d0f17]/60 rounded-xl overflow-hidden transition-all duration-250 shadow-md">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-3.5 text-[11px] font-mono uppercase tracking-wider text-gray-300 bg-[#090b11]/80 hover:bg-white/[0.02] active:bg-white/[0.01] transition-colors border-b border-white/[0.03] text-left cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <Icon className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
          <span className="font-bold text-gray-200">{title}</span>
          {badge && (
            <span className="ml-2 text-[9px] font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded-full font-semibold normal-case">
              {badge}
            </span>
          )}
        </div>
        <ChevronDown className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="p-4 md:p-5 bg-black/10">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AdminPanel() {
  const {
    blocks,
    projects,
    quizzes,
    isAdmin,
    loginAdmin,
    logoutAdmin,
    updateBlock,
    addActivity,
    updateActivity,
    deleteActivity,
    addProject,
    updateProject,
    deleteProject,
    addQuizQuestion,
    updateQuizQuestion,
    deleteQuizQuestion,
    resetToDefaults,
  } = usePortfolio();

  // Authentication states
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState(false);
  const [showPanel, setShowPanel] = useState(false);

  // Active Admin Area: "labs" | "activities" | "projects" | "quizzes" | "raw"
  const [adminTab, setAdminTab] = useState<"labs" | "activities" | "projects" | "quizzes" | "raw">("labs");

  // Collapsible section state groupings to reduce clutter on smaller screens
  const [isLabsSelectOpen, setIsLabsSelectOpen] = useState(true);
  const [isLabsFormOpen, setIsLabsFormOpen] = useState(true);

  const [isActFormOpen, setIsActFormOpen] = useState(true);
  const [isActListOpen, setIsActListOpen] = useState(true);

  const [isProjFormOpen, setIsProjFormOpen] = useState(true);
  const [isProjListOpen, setIsProjListOpen] = useState(true);

  const [isQuizFormOpen, setIsQuizFormOpen] = useState(true);
  const [isQuizListOpen, setIsQuizListOpen] = useState(true);

  const [isRawPayloadOpen, setIsRawPayloadOpen] = useState(true);

  // Selection states
  const [selectedLabId, setSelectedLabId] = useState<string>("content");
  const [editingActivityId, setEditingActivityId] = useState<string | null>(null);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [editingQuizId, setEditingQuizId] = useState<number | null>(null);

  // Form states - Block details
  const [blockTitle, setBlockTitle] = useState("");
  const [blockTagline, setBlockTagline] = useState("");
  const [blockColor, setBlockColor] = useState<"pink" | "cyan" | "emerald" | "orange" | "purple">("pink");

  // Form states - Activity details
  const [actTitle, setActTitle] = useState("");
  const [actDesc, setActDesc] = useState("");
  const [actBadge, setActBadge] = useState("");
  const [actDifficulty, setActDifficulty] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner");
  const [actIcon, setActIcon] = useState("Video");

  // Form states - Project details
  const [projTitle, setProjTitle] = useState("");
  const [projCreator, setProjCreator] = useState("");
  const [projGrade, setProjGrade] = useState("");
  const [projCategory, setProjCategory] = useState<"content" | "cyber" | "data" | "hardware" | "logic">("content");
  const [projDesc, setProjDesc] = useState("");
  const [projTags, setProjTags] = useState("");
  const [projPrompt, setProjPrompt] = useState("");

  // Form states - Quiz details
  const [quizQuest, setQuizQuest] = useState("");
  const [quizOpt1, setQuizOpt1] = useState("");
  const [quizOpt2, setQuizOpt2] = useState("");
  const [quizOpt3, setQuizOpt3] = useState("");
  const [quizOpt4, setQuizOpt4] = useState("");
  const [quizCorrect, setQuizCorrect] = useState<number>(0);
  const [quizExpl, setQuizExpl] = useState("");

  // Raw Export / Import Input
  const [rawJson, setRawJson] = useState("");
  const [rawStatus, setRawStatus] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(false);
    const success = loginAdmin(passcode);
    if (success) {
      setPasscode("");
      setAdminTab("labs");
      // Preload current state for blocks
      const firstBlock = blocks[0];
      if (firstBlock) {
        setBlockTitle(firstBlock.title);
        setBlockTagline(firstBlock.tagline);
        setBlockColor(firstBlock.colorTheme);
      }
    } else {
      setAuthError(true);
    }
  };

  const handleSelectLab = (labId: string) => {
    setSelectedLabId(labId);
    setEditingActivityId(null);
    // Clear forms
    setActTitle("");
    setActDesc("");
    setActBadge("");
    setActDifficulty("Beginner");
    setActIcon("Video");

    // Preload Block update values
    const targetBlock = blocks.find(b => b.id === labId);
    if (targetBlock) {
      setBlockTitle(targetBlock.title);
      setBlockTagline(targetBlock.tagline);
      setBlockColor(targetBlock.colorTheme);
    }
  };

  const saveBlockDetails = () => {
    updateBlock(selectedLabId, {
      title: blockTitle,
      tagline: blockTagline,
      colorTheme: blockColor,
    });
    alert("लैब हेडर विवरण सफलतापूर्वक सुरक्षित कर लिए गए हैं! ✅");
  };

  // Activity Handlers
  const handleEditActivity = (act: Activity) => {
    setEditingActivityId(act.id);
    setActTitle(act.title);
    setActDesc(act.desc);
    setActBadge(act.badge || "");
    setActDifficulty(act.difficulty);
    setActIcon(act.iconName);
  };

  const handleSaveActivity = () => {
    if (!actTitle.trim() || !actDesc.trim()) {
      alert("शीर्षक और विवरण भरना आवश्यक है।");
      return;
    }

    const payload = {
      title: actTitle,
      desc: actDesc,
      badge: actBadge,
      difficulty: actDifficulty,
      iconName: actIcon,
    };

    if (editingActivityId) {
      updateActivity(selectedLabId, editingActivityId, payload);
      setEditingActivityId(null);
      alert("एक्टिविटी सफलतापूर्वक रीकॉन्फ़िगर हो गयी है! ✅");
    } else {
      addActivity(selectedLabId, payload);
      alert("नई एक्टिविटी सफलतापूर्वक जुड़ चुकी है! 🚀");
    }

    // Reset forms
    setActTitle("");
    setActDesc("");
    setActBadge("");
    setActDifficulty("Beginner");
    setActIcon("Video");
  };

  const handleDeleteActivity = (actId: string) => {
    if (confirm("क्या आप वाकई इस एक्टिविटी को हटाना चाहते हैं?")) {
      deleteActivity(selectedLabId, actId);
      setEditingActivityId(null);
    }
  };

  // Student Projects Handlers
  const handleEditProject = (p: ProjectItem) => {
    setEditingProjectId(p.id);
    setProjTitle(p.title);
    setProjCreator(p.creator);
    setProjGrade(p.grade);
    setProjCategory(p.category as any);
    setProjDesc(p.desc);
    setProjTags(p.tags.join(", "));
    setProjPrompt(p.imagePrompt);
  };

  const handleSaveProject = () => {
    if (!projTitle.trim() || !projCreator.trim() || !projDesc.trim()) {
      alert("परियोजना का नाम, छात्र का नाम और विवरण भरना अनिवार्य है।");
      return;
    }

    const payload = {
      title: projTitle,
      creator: projCreator,
      grade: projGrade || "Grade XI",
      category: projCategory,
      desc: projDesc,
      tags: projTags ? projTags.split(",").map(t => t.trim()).filter(Boolean) : ["Hacking", "Lab Design"],
      imagePrompt: projPrompt || "cool terminal layout flat modern neon",
      likes: 12,
      stars: 5,
    };

    if (editingProjectId) {
      updateProject(editingProjectId, payload);
      setEditingProjectId(null);
      alert("परियोजना सफलतापूर्वक अपडेट हो चुकी है! ✅");
    } else {
      addProject(payload);
      alert("नई छात्र परियोजना सफलतापूर्वक गैलरी में प्रस्तुत हो चुकी है! 🎨");
    }

    // Reset Form
    setProjTitle("");
    setProjCreator("");
    setProjGrade("");
    setProjDesc("");
    setProjTags("");
    setProjPrompt("");
  };

  const handleDeleteProject = (projId: string) => {
    if (confirm("क्या आप इस परियोजना को गैलरी से हटाना चाहते हैं?")) {
      deleteProject(projId);
      setEditingProjectId(null);
    }
  };

  // Quiz Questions Handlers
  const handleEditQuiz = (q: QuizQuestion) => {
    setEditingQuizId(q.id);
    setQuizQuest(q.question);
    setQuizOpt1(q.options[0] || "");
    setQuizOpt2(q.options[1] || "");
    setQuizOpt3(q.options[2] || "");
    setQuizOpt4(q.options[3] || "");
    setQuizCorrect(q.correctAnswer);
    setQuizExpl(q.explanation);
  };

  const handleSaveQuiz = () => {
    if (!quizQuest.trim() || !quizOpt1.trim() || !quizOpt2.trim() || quizCorrect < 0 || quizCorrect > 3) {
      alert("कृपया सवाल, कम से कम २ विकल्प और सही विकल्प का सूचकांक (A - D) चुनें।");
      return;
    }

    const payload = {
      question: quizQuest,
      options: [quizOpt1, quizOpt2, quizOpt3, quizOpt4].filter(Boolean),
      correctAnswer: quizCorrect,
      explanation: quizExpl,
    };

    if (editingQuizId) {
      updateQuizQuestion(editingQuizId, payload);
      setEditingQuizId(null);
      alert("क्विज़ सवाल सफलतापूर्वक अपडेट कर दिया गया! ✅");
    } else {
      addQuizQuestion(payload);
      alert("नया क्विज़ सवाल सुरक्षित नागरिकता टेस्ट में जोड़ दिया गया! 🛡️");
    }

    // Reset Form
    setQuizQuest("");
    setQuizOpt1("");
    setQuizOpt2("");
    setQuizOpt3("");
    setQuizOpt4("");
    setQuizCorrect(0);
    setQuizExpl("");
  };

  const handleDeleteQuiz = (qId: number) => {
    if (confirm("क्या आप इस सवाल को साइबर क्विज़ से मिटाना चाहते हैं?")) {
      deleteQuizQuestion(qId);
      setEditingQuizId(null);
    }
  };

  // Export/Import JSON Config
  const triggerExport = () => {
    const fullConfig = {
      blocks,
      projects,
      quizzes,
    };
    setRawJson(JSON.stringify(fullConfig, null, 2));
    setRawStatus("सफलतापूर्वक कॉन्फ़िगरेशन कोड उत्पन्न कर लिया गया है। इसे आप कॉपी करके विद्यालय सर्वर पर स्टोर रख सकते हैं! 📋");
  };

  const triggerImport = () => {
    try {
      if (!rawJson.trim()) {
        alert("कृपया इनपुट बॉक्स में मान्य JSON कोड पेस्ट करें।");
        return;
      }
      const parsed = JSON.parse(rawJson);
      if (parsed.blocks && parsed.projects && parsed.quizzes) {
        // Multi update state
        parsed.blocks.forEach((bl: any) => updateBlock(bl.id, bl));
        // Replace projects/quizzes
        localStorage.setItem("pmshri_projects", JSON.stringify(parsed.projects));
        localStorage.setItem("pmshri_quizzes", JSON.stringify(parsed.quizzes));
        localStorage.setItem("pmshri_blocks", JSON.stringify(parsed.blocks));
        alert("कॉन्फ़िगरेशन कोड सफलतापूर्वक इम्पोर्ट कर लिया गया है! पूरा ऐप रीफ्रेश हो चुका है। 🎉");
        window.location.reload();
      } else {
        setRawStatus("अमान्य स्कीमा: JSON में 'blocks', 'projects', और 'quizzes' तीनो एरे होने अत्यंत आवश्यक हैं।");
      }
    } catch (err: any) {
      setRawStatus(`इम्पोर्ट त्रुटि: ${err.message || "कोड सही से पार्स नहीं हो सका।"}`);
    }
  };

  return (
    <section id="system-admin-panel" className="p-6 md:p-10 border-b border-white/[0.05] bg-[#090b11] relative cyber-grid-dense">
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-indigo-500/[0.02] rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-mono text-[10px] uppercase">
              <Settings className="w-3 h-3 animate-spin" />
              <span>Administrative Gateway // Master Sandbox</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-white mt-1.5">
              🛡️ पीएम श्री विद्यालय एडमिन पैनल (Scholastic System)
            </h2>
            <p className="text-xs text-gray-400 mt-1 font-sans">
              यह पैनल आपको बिना किसी कोडिंग के लाइव ऐप के सभी 5 लैब टैब्स, उनके क्रियाकलापों, परियोजनाओं और सुरक्षित क्विज़ को सीधे अपडेट करने की अनुमति देता है।
            </p>
          </div>

          <button
            onClick={() => setShowPanel(!showPanel)}
            className={`px-4 py-2 text-xs font-display font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-md active:scale-95 border cursor-pointer ${
              showPanel 
                ? "bg-red-950/20 text-red-400 border-red-500/30 hover:bg-red-950/40" 
                : "bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-500/40"
            }`}
          >
            {showPanel ? (
              <>
                <span>पैनल बंद करें (Hide Console)</span>
                <X className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>सुरक्षित एडमिन पैनल खोलें (Edit Mode)</span>
                <Sliders className="w-4 h-4 animate-pulse" />
              </>
            )}
          </button>
        </div>

        {/* Dynamic transition panel block */}
        <AnimatePresence>
          {showPanel && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              {!isAdmin ? (
                /* Password form validation */
                <div className="max-w-md mx-auto p-6 bg-black/50 border border-indigo-500/30 rounded-2xl space-y-4 shadow-xl">
                  <div className="text-center space-y-1">
                    <KeyRound className="w-10 h-10 text-indigo-400 mx-auto animate-bounce" />
                    <h3 className="text-sm font-display font-bold text-gray-200">
                      सुरक्षित प्रबंधक प्रमाणिकरण (Admin Access)
                    </h3>
                    <p className="text-[11px] text-gray-500">
                      संकेत: डिफ़ॉल्ट स्कूल पासकोड <span className="text-indigo-400 font-bold font-mono">pmshri</span> या <span className="text-indigo-400 font-bold font-mono">admin</span> का प्रयोग करें।
                    </p>
                  </div>

                  <form onSubmit={handleLogin} className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">
                        मास्टर सुरक्षा पासकोड दर्ज करें:
                      </label>
                      <input
                        type="password"
                        value={passcode}
                        onChange={(e) => setPasscode(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-[#11141d] border border-white/[0.08] focus:border-indigo-500 outline-none rounded-xl px-3 py-2 text-sm text-gray-100 placeholder-gray-600 tracking-widest text-center"
                      />
                    </div>

                    {authError && (
                      <p className="text-[10px] text-red-400 font-mono text-center flex items-center justify-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>त्रुटि संदेश: गलत पासकोड/सुरक्षित पैरामीटर अनुपलब्ध।</span>
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-display text-xs font-semibold rounded-xl transition-all shadow-md hover:shadow-indigo-500/20 active:scale-98 cursor-pointer"
                    >
                      सत्यापित करें और कंसोल खोलें ➜
                    </button>
                  </form>
                </div>
              ) : (
                /* Authenticated fully-featured active panels workspace */
                <div className="bg-[#0b0c12] border border-white/[0.05] rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
                  
                  {/* Left sidebar directory layout */}
                  <div className="bg-black/40 border-r border-white/[0.05] p-4 lg:w-60 shrink-0 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-white/[0.05]">
                      <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                        <span>ADMIN SESSION</span>
                      </span>
                      <button
                        onClick={logoutAdmin}
                        className="text-[9px] font-mono bg-red-950/30 border border-red-500/20 hover:bg-red-900/30 text-red-300 px-2 py-0.5 rounded transition-all cursor-pointer"
                      >
                        LOGOUT
                      </button>
                    </div>

                    {/* Operational tabs selection buttons */}
                    <div className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-none">
                      {[
                        { id: "labs", label: "🏫 लैब हेडर एडिट", icon: Layout },
                        { id: "activities", label: "⚙️ लैब एक्टिविटीज", icon: Sliders },
                        { id: "projects", label: "🎨 छात्र प्रोजेक्ट्स", icon: Palette },
                        { id: "quizzes", label: "🛡️ सुरक्षा क्विज प्रश्नावली", icon: Shield },
                        { id: "raw", label: "📋 कॉन्फ़िग JSON (इम्पोर्ट/एक्सपोर्ट)", icon: FileCode }
                      ].map((tabItem) => {
                        const Icon = tabItem.icon;
                        return (
                          <button
                            key={tabItem.id}
                            onClick={() => setAdminTab(tabItem.id as any)}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 border ${
                              adminTab === tabItem.id
                                ? "bg-indigo-950/40 border-indigo-500/30 text-indigo-300 shadow-sm"
                                : "border-transparent text-gray-400 hover:text-white hover:bg-white/[0.02]"
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5 shrink-0" />
                            <span>{tabItem.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Backup & quick resets keys */}
                    <div className="pt-4 border-t border-white/[0.05] space-y-2">
                      <span className="block text-[9px] font-mono text-gray-500 uppercase tracking-wider pl-1">
                        सिस्टम बैकअप (System Tools)
                      </span>
                      <button
                        onClick={() => {
                          if (confirm("क्या आप वाकई सभी डेटा को विद्यालय के स्थायी डिफ़ॉल्ट्स पर रीसेट करना चाहते हैं? इससे आपके द्वारा किया गया अस्थायी बदलाव मिट जाएगा।")) {
                            resetToDefaults();
                            alert("सभी लैब और गतिविधियों को स्कूल की मूल स्थिति में रीसेट कर दिया गया है! 🔄");
                            window.location.reload();
                          }
                        }}
                        className="w-full py-1.5 text-left text-[10px] font-mono text-amber-400 hover:text-amber-300 bg-amber-950/10 border border-amber-500/10 hover:border-amber-500/30 px-3 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3 animate-spin-slow" />
                        <span>फ़ैक्टरी रीसेट (Restore Factory)</span>
                      </button>
                    </div>
                  </div>

                  {/* Active Panel Content Region */}
                  <div id="system-admin-panel" className="flex-1 p-5 md:p-6 lg:max-h-[600px] overflow-y-auto">
                    
                    {/* AREA 1: LABS TAB HEADER EDITS */}
                    {adminTab === "labs" && (
                      <div className="space-y-5">
                        <div className="pb-2 border-b border-white/[0.05]">
                          <span className="text-[10px] font-mono text-indigo-400 uppercase">SECTION 01 // HEADERS EDITOR</span>
                          <h3 className="text-sm font-display font-bold text-white">🏫 मुख्य विद्यालय लैब टैब कॉन्फ़िगरेशन</h3>
                          <p className="text-[11px] text-gray-500 mt-0.5">जिस भी टैब का आप नाम बदलना चाहते हैं, उसे नीचे चुनें और नया हेडर सबमिट करें:</p>
                        </div>

                        <div className="flex flex-col gap-4">
                          <CollapsibleSection
                            title="१. लैब चयन करें (Select Lab Block)"
                            icon={Layout}
                            isOpen={isLabsSelectOpen}
                            onToggle={() => setIsLabsSelectOpen(!isLabsSelectOpen)}
                            badge={`Active: ${blocks.find((b) => b.id === selectedLabId)?.title || "None"}`}
                          >
                            {/* Quick filter block selector */}
                            <div className="flex flex-wrap gap-1.5 p-1 bg-black/40 border border-white/[0.04] rounded-lg">
                              {blocks.map((bl) => (
                                <button
                                  key={bl.id}
                                  onClick={() => handleSelectLab(bl.id)}
                                  className={`px-3 py-1.5 text-[11px] font-mono rounded-md transition-all cursor-pointer ${
                                    selectedLabId === bl.id
                                      ? "bg-indigo-600 text-white font-bold"
                                      : "text-gray-400 hover:text-gray-200"
                                  }`}
                                >
                                  {bl.title}
                                </button>
                              ))}
                            </div>
                          </CollapsibleSection>

                          <CollapsibleSection
                            title="२. हेडर संपादन विवरण (Header Edit Fields)"
                            icon={Sliders}
                            isOpen={isLabsFormOpen}
                            onToggle={() => setIsLabsFormOpen(!isLabsFormOpen)}
                          >
                            <div className="space-y-4">
                              {/* Editor inputs fields */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                                <div>
                                  <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">लैब का नाम (Block Tab Title)</label>
                                  <input
                                    type="text"
                                    value={blockTitle}
                                    onChange={(e) => setBlockTitle(e.target.value)}
                                    className="w-full bg-[#11141d] border border-white/[0.08] focus:border-indigo-505 outline-none rounded-lg px-3 py-2 text-gray-200"
                                  />
                                </div>

                                <div>
                                  <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">विजुअल थीम कलर (Visual Color Theme)</label>
                                  <select
                                    value={blockColor}
                                    onChange={(e) => setBlockColor(e.target.value as any)}
                                    className="w-full bg-[#11141d] border border-white/[0.08] focus:border-indigo-300 outline-none rounded-lg px-2 py-2 text-gray-200"
                                  >
                                    <option value="pink">Pink Accent (Digital Content)</option>
                                    <option value="cyan">Cyan Accent (Cyber Sentinels)</option>
                                    <option value="emerald">Emerald Accent (Data Miners)</option>
                                    <option value="orange">Orange Accent (Hardware Hackers)</option>
                                    <option value="purple">Purple Accent (Logic Architects)</option>
                                  </select>
                                </div>

                                <div className="md:col-span-2">
                                  <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">टैगलाइन वर्णन (Lab Tagline / Headline)</label>
                                  <textarea
                                    value={blockTagline}
                                    onChange={(e) => setBlockTagline(e.target.value)}
                                    rows={3}
                                    className="w-full bg-[#11141d] border border-white/[0.08] focus:border-indigo-505 outline-none rounded-lg p-3 text-gray-200 leading-normal"
                                  />
                                </div>
                              </div>

                              <button
                                onClick={saveBlockDetails}
                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-display text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                              >
                                <Save className="w-4 h-4" />
                                <span>लैब हेड सुरक्षित करें (Apply Changes)</span>
                              </button>
                            </div>
                          </CollapsibleSection>
                        </div>
                      </div>
                    )}


                    {/* AREA 2: ACTIVITIES IN THE LABS */}
                    {adminTab === "activities" && (
                      <div className="space-y-6">
                        <div className="pb-2 border-b border-white/[0.05] flex items-center justify-between">
                          <div>
                            <span className="text-[10px] font-mono text-indigo-400 uppercase">SECTION 02 // LAB ACTIVITIES DESK</span>
                            <h3 className="text-sm font-display font-bold text-white">⚙️ लैब गतिविधियों का प्रबंधन (Manage Activities)</h3>
                          </div>
                          
                          <select
                            value={selectedLabId}
                            onChange={(e) => handleSelectLab(e.target.value)}
                            className="bg-indigo-950/20 border border-indigo-500/20 rounded p-1.5 text-[11px] text-indigo-300 font-mono outline-none"
                          >
                            {blocks.map(b => (
                              <option key={b.id} value={b.id}>{b.title}</option>
                            ))}
                          </select>
                        </div>

                        {/* Layout grid containing Editor Form + Existing Items List */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                          
                          {/* Form Section */}
                          <div className="lg:col-span-5 w-full">
                            <CollapsibleSection
                              title={editingActivityId ? "✍️ एक्टिविटी संपादन कंसोल" : "➕ नई एक्टिविटी जोड़ें"}
                              icon={Plus}
                              isOpen={isActFormOpen}
                              onToggle={() => setIsActFormOpen(!isActFormOpen)}
                            >
                              <div className="space-y-3 text-xs font-sans">
                                <div>
                                  <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">एक्टिविटी का शीर्षक (Title)</label>
                                  <input
                                    type="text"
                                    value={actTitle}
                                    onChange={(e) => setActTitle(e.target.value)}
                                    placeholder="जैसे: Advanced SQL Loops"
                                    className="w-full bg-[#11141d] border border-white/[0.08] focus:border-indigo-500 outline-none rounded px-3 py-2 text-gray-200"
                                  />
                                </div>

                                <div>
                                  <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">पॉकेट बैच बिल्ला (Custom Badge)</label>
                                  <input
                                    type="text"
                                    value={actBadge}
                                    onChange={(e) => setActBadge(e.target.value)}
                                    placeholder="जैसे: SQL Knight"
                                    className="w-full bg-[#11141d] border border-white/[0.08] focus:border-indigo-505 outline-none rounded px-3 py-2 text-gray-200"
                                  />
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">कठिनाई स्तर (Difficulty)</label>
                                    <select
                                      value={actDifficulty}
                                      onChange={(e) => setActDifficulty(e.target.value as any)}
                                      className="w-full bg-[#11141d] border border-white/[0.08] rounded px-1.5 py-1.5 text-gray-200"
                                    >
                                      <option value="Beginner">Beginner</option>
                                      <option value="Intermediate">Intermediate</option>
                                      <option value="Advanced">Advanced</option>
                                    </select>
                                  </div>

                                  <div>
                                    <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">विजुअल आइकन (Icon Category)</label>
                                    <select
                                      value={actIcon}
                                      onChange={(e) => setActIcon(e.target.value)}
                                      className="w-full bg-[#11141d] border border-white/[0.08] rounded px-1.5 py-1.5 text-gray-200 font-mono"
                                    >
                                      <option value="Video">Video Camera</option>
                                      <option value="Clapperboard">Clapperboard</option>
                                      <option value="Sparkles">Sparkles</option>
                                      <option value="Mic">Microphone</option>
                                      <option value="Megaphone">Megaphone</option>
                                      <option value="ShieldAlert">ShieldAlert</option>
                                      <option value="MailWarning">MailWarning</option>
                                      <option value="Lock">Lock</option>
                                      <option value="Database">Database</option>
                                      <option value="FileSpreadsheet">Spreadsheet</option>
                                      <option value="Cpu">Microchip</option>
                                      <option value="Binary">Binary Terminal</option>
                                    </select>
                                  </div>
                                </div>

                                <div>
                                  <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">संक्षिप्त गतिविधि विवरण (Description)</label>
                                  <textarea
                                    value={actDesc}
                                    onChange={(e) => setActDesc(e.target.value)}
                                    rows={3}
                                    placeholder="डेटाबेस सॉर्टिंग पल्स या क्रिप्टोग्राफी के बारे में ३-४ बेहतरीन पंक्तियाँ दर्ज करें।"
                                    className="w-full bg-[#11141d] border border-white/[0.08] focus:border-indigo-500 outline-none rounded p-2 text-gray-200 leading-normal"
                                  />
                                </div>

                                <div className="flex gap-1.5 pt-2">
                                  <button
                                    onClick={handleSaveActivity}
                                    className="flex-1 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded font-semibold transition-all text-center flex justify-center items-center gap-1 cursor-pointer"
                                  >
                                    <Check className="w-4 h-4" />
                                    <span>{editingActivityId ? "बदलाव सुरक्षित करें" : "एक्टिविटी जोड़ें"}</span>
                                  </button>
                                  
                                  {editingActivityId && (
                                    <button
                                      onClick={() => {
                                        setEditingActivityId(null);
                                        setActTitle("");
                                        setActDesc("");
                                        setActBadge("");
                                      }}
                                      className="p-1 px-2.5 bg-zinc-800 hover:bg-zinc-700 text-gray-300 rounded cursor-pointer"
                                      title="रद्द करें"
                                    >
                                      X
                                    </button>
                                  )}
                                </div>
                              </div>
                            </CollapsibleSection>
                          </div>

                          {/* Preview & Existing List Section */}
                          <div className="lg:col-span-7 w-full font-sans">
                            <CollapsibleSection
                              title="वर्तमान गतिविधियाँ सूची (Existing Activities List)"
                              icon={Sliders}
                              isOpen={isActListOpen}
                              onToggle={() => setIsActListOpen(!isActListOpen)}
                              badge={`${blocks.find(b => b.id === selectedLabId)?.activities.length || 0}`}
                            >
                              <div className="space-y-1.5 max-h-[350px] overflow-y-auto pr-1">
                                {blocks.find(b => b.id === selectedLabId)?.activities.map((act) => (
                                  <div 
                                    key={act.id} 
                                    className="p-2.5 bg-white/[0.01] hover:bg-white/[0.02] border border-white/[0.04] hover:border-indigo-500/20 rounded-xl transition-all flex items-start justify-between gap-3 text-xs"
                                  >
                                    <div className="space-y-1">
                                      <div className="flex items-center gap-2">
                                        <span className="font-bold text-gray-100">{act.title}</span>
                                        {act.badge && (
                                          <span className="text-[8px] font-mono bg-indigo-500/10 text-indigo-300 px-1.5 rounded-full border border-indigo-500/15 font-semibold">
                                            {act.badge}
                                          </span>
                                        )}
                                        <span className="text-[9px] font-mono text-gray-500 uppercase">[{act.difficulty}]</span>
                                      </div>
                                      <p className="text-[11px] text-gray-400 leading-relaxed max-w-md">{act.desc}</p>
                                    </div>

                                    <div className="flex items-center gap-1 shrink-0">
                                      <button
                                        onClick={() => handleEditActivity(act)}
                                        className="p-1 bg-white/[0.04] hover:bg-indigo-600/20 border border-white/[0.06] hover:border-indigo-500/40 text-indigo-400 rounded transition-all cursor-pointer"
                                        title="एडिट करें"
                                      >
                                        <Edit3 className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        onClick={() => handleDeleteActivity(act.id)}
                                        className="p-1 bg-white/[0.04] hover:bg-red-950/20 border border-white/[0.06] hover:border-red-500/40 text-red-400 rounded transition-all cursor-pointer"
                                        title="हटाएं"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </CollapsibleSection>
                          </div>

                        </div>
                      </div>
                    )}


                    {/* AREA 3: STUDENT PROJECTS GALLERY SHOWCASE */}
                    {adminTab === "projects" && (
                      <div className="space-y-6">
                        <div className="pb-2 border-b border-white/[0.05]">
                          <span className="text-[10px] font-mono text-indigo-400 uppercase">SECTION 03 // STUDENT PORTFOLIO CREATIVE CORNER</span>
                          <h3 className="text-sm font-display font-bold text-white">🎨 विद्यार्थी परियोजनाओं का नियंत्रण गृह (Student Projects Panel)</h3>
                          <p className="text-[11px] text-gray-500 mt-0.5">यहाँ छात्र-छात्राओं के द्वारा बनाई गयी परियोजनाओं को संपादित या संवर्धित किया जा सकता है:</p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs font-sans">
                          {/* Form layout */}
                          <div className="lg:col-span-5 w-full">
                            <CollapsibleSection
                              title={editingProjectId ? "📝 प्रोजेक्ट संपादित करें" : "➕ नया प्रोजेक्ट गैलरी में जोड़ें"}
                              icon={Plus}
                              isOpen={isProjFormOpen}
                              onToggle={() => setIsProjFormOpen(!isProjFormOpen)}
                            >
                              <div className="space-y-3">
                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">परियोजना शीर्षक (Project Title)</label>
                                    <input
                                      type="text"
                                      value={projTitle}
                                      onChange={(e) => setProjTitle(e.target.value)}
                                      placeholder="जैसे: Cyber Fire Guard"
                                      className="w-full bg-[#11141d] border border-white/[0.08] px-2 py-1.5 text-gray-200 rounded"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">छात्र कृतिकर्ता (Creators names)</label>
                                    <input
                                      type="text"
                                      value={projCreator}
                                      onChange={(e) => setProjCreator(e.target.value)}
                                      placeholder="जैसे: Tanmay Kumar"
                                      className="w-full bg-[#11141d] border border-white/[0.08] px-2 py-1.5 text-gray-200 rounded"
                                    />
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">कक्षा / ग्रेड (Grade Class)</label>
                                    <input
                                      type="text"
                                      value={projGrade}
                                      onChange={(e) => setProjGrade(e.target.value)}
                                      placeholder="जैसे: Grade XI / Grade XII"
                                      className="w-full bg-[#11141d] border border-white/[0.08] px-2 py-1.5 text-gray-200 rounded"
                                    />
                                  </div>

                                  <div>
                                    <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">श्रेणी प्रयोगशाला (Section Block)</label>
                                    <select
                                      value={projCategory}
                                      onChange={(e) => setProjCategory(e.target.value as any)}
                                      className="w-full bg-[#11141d] border border-white/[0.08] px-1 py-1.5 text-gray-200 rounded"
                                    >
                                      <option value="content">Digital Creators (Block 1)</option>
                                      <option value="cyber">Cyber Sentinels (Block 2)</option>
                                      <option value="data">Data Miners (Block 3)</option>
                                      <option value="hardware">Hardware Hackers (Block 4)</option>
                                      <option value="logic">Logic Architects (Block 5)</option>
                                    </select>
                                  </div>
                                </div>

                                <div>
                                  <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">अवधारणा टैग्स (Comma Separated Key Tags)</label>
                                  <input
                                    type="text"
                                    value={projTags}
                                    onChange={(e) => setProjTags(e.target.value)}
                                    placeholder="जैसे: Security, Arduino, IoT"
                                    className="w-full bg-[#11141d] border border-white/[0.08] px-2 py-1.5 text-gray-200 rounded"
                                  />
                                </div>

                                <div>
                                  <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">सृजनात्मक डिज़ाइन इमेज प्रॉम्प्ट (Artistic Graphic Prompt)</label>
                                  <input
                                    type="text"
                                    value={projPrompt}
                                    onChange={(e) => setProjPrompt(e.target.value)}
                                    placeholder="जैसे: cinematic microprocessor layout green lights"
                                    className="w-full bg-[#11141d] border border-white/[0.08] px-2 py-1.5 text-gray-200 rounded font-mono"
                                  />
                                </div>

                                <div>
                                  <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">विवरण (Description story - 3 lines)</label>
                                  <textarea
                                    value={projDesc}
                                    onChange={(e) => setProjDesc(e.target.value)}
                                    rows={2}
                                    className="w-full bg-[#11141d] border border-white/[0.08] p-2 text-gray-200 rounded leading-normal"
                                  />
                                </div>

                                <div className="flex gap-2 pt-1">
                                  <button
                                    onClick={handleSaveProject}
                                    className="flex-1 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded font-bold transition-all text-center flex items-center justify-center gap-1 cursor-pointer"
                                  >
                                    <Check className="w-4 h-4" />
                                    <span>{editingProjectId ? "बदलाव सेव करें" : "प्रोजेक्ट प्रकाशित करें"}</span>
                                  </button>
                                  {editingProjectId && (
                                    <button
                                      onClick={() => {
                                        setEditingProjectId(null);
                                        setProjTitle("");
                                        setProjCreator("");
                                        setProjDesc("");
                                        setProjTags("");
                                      }}
                                      className="px-2.5 bg-zinc-800 text-gray-300 rounded cursor-pointer"
                                    >
                                      X
                                    </button>
                                  )}
                                </div>
                              </div>
                            </CollapsibleSection>
                          </div>

                          {/* Existing Projects Feed layout scroll */}
                          <div className="lg:col-span-7 w-full font-sans">
                            <CollapsibleSection
                              title="परियोजना गैलरी (Existing Projects List)"
                              icon={Sliders}
                              isOpen={isProjListOpen}
                              onToggle={() => setIsProjListOpen(!isProjListOpen)}
                              badge={`${projects.length}`}
                            >
                              <div className="space-y-1.5 max-h-[350px] overflow-y-auto pr-1">
                                {projects.map((proj) => (
                                  <div 
                                    key={proj.id}
                                    className="p-2.5 bg-white/[0.01] hover:bg-white/[0.02] border border-white/[0.04] hover:border-indigo-500/20 rounded-xl transition-all flex items-start justify-between gap-3 text-xs"
                                  >
                                    <div>
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <strong className="text-gray-100">{proj.title}</strong>
                                        <span className="text-[10px] font-mono text-indigo-400">{proj.creator} ({proj.grade})</span>
                                        <span className="text-[8px] font-mono uppercase bg-white/[0.05] border border-white/[0.06] px-1.5 rounded-full text-gray-400">
                                          Tab: {proj.category}
                                        </span>
                                      </div>
                                      <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">{proj.desc}</p>
                                      <div className="flex gap-1 flex-wrap mt-1">
                                        {proj.tags.map((t, idx) => (
                                          <span key={idx} className="text-[8px] font-mono text-gray-500 font-semibold">#{t}</span>
                                        ))}
                                      </div>
                                    </div>

                                    <div className="flex items-center gap-1 shrink-0">
                                      <button
                                        onClick={() => handleEditProject(proj)}
                                        className="p-1 bg-white/[0.04] hover:bg-indigo-600/20 border border-white/[0.06] hover:border-indigo-500/40 text-indigo-400 rounded transition-all cursor-pointer"
                                      >
                                        <Edit3 className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        onClick={() => handleDeleteProject(proj.id)}
                                        className="p-1 bg-white/[0.04] hover:bg-red-950/20 border border-white/[0.06] hover:border-red-500/40 text-red-400 rounded transition-all cursor-pointer"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </CollapsibleSection>
                          </div>
                        </div>
                      </div>
                    )}


                    {/* AREA 4: QUIZ QUESTIONS MANAGEMENT */}
                    {adminTab === "quizzes" && (
                      <div className="space-y-6">
                        <div className="pb-2 border-b border-white/[0.05]">
                          <span className="text-[10px] font-mono text-indigo-400 uppercase">SECTION 04 // QUIZ SAFETY CONTROLLER</span>
                          <h3 className="text-sm font-display font-bold text-white">🛡️ सुरक्षित डिजिटल नागरिकता क्विज प्रबंधन (Trivia Console)</h3>
                          <p className="text-[11px] text-gray-500 mt-0.5">क्विज़ के महत्वपूर्ण प्रश्नों और व्याख्यात्मक गाइडों को तुरंत एडिट करें:</p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs font-sans">
                          {/* Form to submit questions */}
                          <div className="lg:col-span-5 bg-black/40 border border-white/[0.05] p-4 rounded-xl space-y-3">
                            <h4 className="text-[11px] font-mono text-indigo-400 font-bold uppercase border-b border-white/[0.05] pb-1">
                              {editingQuizId ? "🔧 क्विज़ सवाल एडिट करें" : "➕ नया सवाल क्विज़ में जोड़ें"}
                            </h4>

                            <div>
                              <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">सवाल पाठ (Question text)</label>
                              <input
                                type="text"
                                value={quizQuest}
                                onChange={(e) => setQuizQuest(e.target.value)}
                                placeholder="जैसे: What is cyber hygiene?"
                                className="w-full bg-[#11141d] border border-white/[0.08] px-2 py-1.5 text-gray-200 rounded"
                              />
                            </div>

                            {/* 4 Choices Options */}
                            <div className="space-y-1.5">
                              <span className="block text-[8px] font-mono text-gray-500 uppercase">A - D चार विकल्प दर्ज करें:</span>
                              
                              <input
                                type="text"
                                value={quizOpt1}
                                onChange={(e) => setQuizOpt1(e.target.value)}
                                placeholder="विकल्प A // Option A"
                                className="w-full bg-[#11141d] border border-white/[0.06] px-2 py-1.5 text-gray-200 rounded text-[11px]"
                              />
                              <input
                                type="text"
                                value={quizOpt2}
                                onChange={(e) => setQuizOpt2(e.target.value)}
                                placeholder="विकल्प B // Option B"
                                className="w-full bg-[#11141d] border border-white/[0.06] px-2 py-1.5 text-gray-200 rounded text-[11px]"
                              />
                              <input
                                type="text"
                                value={quizOpt3}
                                onChange={(e) => setQuizOpt3(e.target.value)}
                                placeholder="विकल्प C // Option C"
                                className="w-full bg-[#11141d] border border-white/[0.06] px-2 py-1.5 text-gray-200 rounded text-[11px]"
                              />
                              <input
                                type="text"
                                value={quizOpt4}
                                onChange={(e) => setQuizOpt4(e.target.value)}
                                placeholder="विकल्प D // Option D"
                                className="w-full bg-[#11141d] border border-white/[0.06] px-2 py-1.5 text-gray-200 rounded text-[11px]"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">सही उत्तर (Correct Option index)</label>
                                <select
                                  value={quizCorrect}
                                  onChange={(e) => setQuizCorrect(parseInt(e.target.value))}
                                  className="w-full bg-[#11141d] border border-white/[0.08] py-1.5 text-gray-200 rounded text-[11px]"
                                >
                                  <option value={0}>Choice A</option>
                                  <option value={1}>Choice B</option>
                                  <option value={2}>Choice C</option>
                                  <option value={3}>Choice D</option>
                                </select>
                              </div>
                            </div>

                            <div>
                              <label className="block text-[9px] font-mono text-gray-400 uppercase mb-1">व्याख्यात्मक हल (Explanation for review)</label>
                              <textarea
                                value={quizExpl}
                                onChange={(e) => setQuizExpl(e.target.value)}
                                rows={2}
                                className="w-full bg-[#11141d] border border-white/[0.08] p-2 text-gray-200 rounded leading-normal"
                              />
                            </div>

                            <div className="flex gap-2">
                              <button
                                onClick={handleSaveQuiz}
                                className="flex-1 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded font-bold transition-all text-center flex items-center justify-center gap-1 cursor-pointer"
                              >
                                <Check className="w-4 h-4" />
                                <span>{editingQuizId ? "संशोधित करें" : "सवाल जोड़ें"}</span>
                              </button>
                              {editingQuizId && (
                                <button
                                  onClick={() => {
                                    setEditingQuizId(null);
                                    setQuizQuest("");
                                    setQuizOpt1("");
                                    setQuizOpt2("");
                                    setQuizExpl("");
                                  }}
                                  className="p-1 px-2 bg-zinc-800 text-gray-300 rounded cursor-pointer"
                                >
                                  X
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Existing feed list */}
                          <div className="lg:col-span-7 space-y-2">
                            <span className="block text-[10px] font-mono text-gray-500 uppercase tracking-widest pl-1">
                              सुरक्षित क्विज़ प्रश्नावली ({quizzes.length}):
                            </span>

                            <div className="space-y-1.5 max-h-[350px] overflow-y-auto pr-1">
                              {quizzes.map((q, idx) => (
                                <div 
                                  key={q.id}
                                  className="p-2.5 bg-white/[0.01] hover:bg-white/[0.02] border border-white/[0.04] hover:border-indigo-500/20 rounded-xl transition-all flex items-start justify-between gap-3 text-xs animate-fadeIn"
                                >
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <strong className="text-purple-300">Q-{idx+1}</strong>
                                      <p className="text-gray-200 font-medium leading-relaxed">{q.question}</p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-1.5 mt-2 font-sans pl-5 text-[10px]">
                                      {q.options.map((opt, oIdx) => (
                                        <div key={oIdx} className={`p-1 pl-2 rounded ${oIdx === q.correctAnswer ? "bg-emerald-950/25 border border-emerald-500/25 text-emerald-300" : "bg-white/[0.01] text-gray-500"}`}>
                                          {String.fromCharCode(65+oIdx)}. {opt}
                                        </div>
                                      ))}
                                    </div>
                                    {q.explanation && (
                                      <p className="text-[10px] font-mono text-gray-500 mt-2 pl-5 italic">// Expl: {q.explanation}</p>
                                    )}
                                  </div>

                                  <div className="flex items-center gap-1 shrink-0">
                                    <button
                                      onClick={() => handleEditQuiz(q)}
                                      className="p-1 bg-white/[0.04] hover:bg-indigo-600/20 border border-white/[0.06] hover:border-indigo-500/40 text-indigo-400 rounded transition-all cursor-pointer"
                                    >
                                      <Edit3 className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteQuiz(q.id)}
                                      className="p-1 bg-white/[0.04] hover:bg-red-950/20 border border-white/[0.06] hover:border-red-500/40 text-red-400 rounded transition-all cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>

                          </div>
                        </div>
                      </div>
                    )}


                    {/* AREA 5: CONFIG DATA EXPORT / IMPORT CODES */}
                    {adminTab === "raw" && (
                      <div className="space-y-5">
                        <div className="pb-2 border-b border-white/[0.05]">
                          <span className="text-[10px] font-mono text-indigo-400 uppercase">SECTION 05 // SYSTEM SYNC ENGINE</span>
                          <h3 className="text-sm font-display font-bold text-white">📋 सिस्टम कॉन्फ़िगरेशन बैकअप कोड (Global Sync Console)</h3>
                          <p className="text-[11px] text-gray-500 mt-0.5">यहाँ से विद्यालय के समस्त लैब्स और क्विज़ विवरण का संयुक्त JSON कॉन्फ़िगरेशन कोड एक्सपोर्ट या इम्पोर्ट करें:</p>
                        </div>

                        <div className="space-y-3 font-sans text-xs">
                          <div>
                            <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">
                              सिस्टम कॉन्फ़िगरेशन कोड बॉक्स (Dynamic JSON Payload)
                            </label>
                            <textarea
                              value={rawJson}
                              onChange={(e) => setRawJson(e.target.value)}
                              rows={10}
                              placeholder="कॉन्फ़िगरेशन कोड उत्पन्न करने के लिए 'क्लब कोड जनरेट करें' दबाएं..."
                              className="w-full bg-[#11141d] border border-white/[0.08] focus:border-indigo-500 outline-none rounded-xl p-4 font-mono text-[10px] text-indigo-300 leading-normal"
                            />
                          </div>

                          {rawStatus && (
                            <div className="p-3 bg-indigo-950/20 border border-indigo-500/35 rounded-xl font-mono text-[10px] text-indigo-300 flex items-start gap-1.5 leading-relaxed">
                              <Info className="w-4 h-4 shrink-0 mt-0.5" />
                              <span>{rawStatus}</span>
                            </div>
                          )}

                          <div className="flex gap-3">
                            <button
                              onClick={triggerExport}
                              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-display text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                            >
                              <RefreshCw className="w-4 h-4" />
                              <span>क्लब कोड जनरेट करें (Export Configuration)</span>
                            </button>

                            <button
                              onClick={triggerImport}
                              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-display text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                            >
                              <FileCode className="w-4 h-4" />
                              <span>कोड इम्पोर्ट करें (Import Data Sync)</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                  </div>

                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
