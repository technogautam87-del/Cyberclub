/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Video, ShieldAlert, Database, Cpu, Binary, Sparkles, 
  Layers, Award, GraduationCap, ArrowRight, Eye, ChevronDown, 
  Wifi, ShieldCheck, Mail, Heart, Github, Terminal, Zap, BookOpen,
  MessageSquare, Bot, Send, X, Info, HelpCircle, Palette, Settings,
  Sun, Moon, ChevronLeft, Plus, Trash2, CheckCircle, FileSpreadsheet, Layout
} from "lucide-react";
import { usePortfolio } from "./PortfolioContext";
import DigitalContentCreators from "./components/DigitalContentCreators";
import CyberSentinels from "./components/CyberSentinels";
import DataMiners from "./components/DataMiners";
import HardwareHackers from "./components/HardwareHackers";
import LogicArchitects from "./components/LogicArchitects";
import ProjectGallery from "./components/ProjectGallery";
import CyberQuiz from "./components/CyberQuiz";
import AdminPanel from "./components/AdminPanel";
import ReportCard from "./components/ReportCard";

export default function App() {
  const { blocks, addActivity, deleteActivity } = usePortfolio();

  // Dynamic Theme state configuration
  const [theme, setTheme] = useState<"dark" | "light" | "custom">(() => {
    return (localStorage.getItem("pmshri_theme") as any) || "dark";
  });
  const [customAccent, setCustomAccent] = useState<string>(() => {
    return localStorage.getItem("pmshri_custom_accent") || "saffron";
  });
  const [customBg, setCustomBg] = useState<string>(() => {
    return localStorage.getItem("pmshri_custom_bg") || "sage";
  });
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);

  // Active Block Tab / Multi-page view configuration
  const [activeBlockTab, setActiveBlockTab] = useState<string>(() => {
    return localStorage.getItem("pmshri_active_tab") || "dashboard";
  });
  const [currentTime, setCurrentTime] = useState("");

  // Interactive Helper Popup States
  const [showUserManual, setShowUserManual] = useState(true);

  // Simulated Cyber Mitra Chatbot States
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [chatbotMessages, setChatbotMessages] = useState([
    {
      sender: "bot",
      text: "नमस्ते भावी साइबर जीनियस! मैं विद्यालय का वर्चुअल गाइड 'साइबर मित्र' हूँ। 🛡️ मैं आपको सुरक्षित साइबर आदतों और कोडिंग को अनलॉक करने में मदद करूँगा। क्लब के किसी भी प्रोजेक्ट या गतिविधि के बारे में मुझसे सवाल पूछें!",
      time: "14:12"
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isBotTyping, setIsBotTyping] = useState(false);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem("pmshri_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("pmshri_custom_accent", customAccent);
  }, [customAccent]);

  useEffect(() => {
    localStorage.setItem("pmshri_custom_bg", customBg);
  }, [customBg]);

  useEffect(() => {
    localStorage.setItem("pmshri_active_tab", activeBlockTab);
  }, [activeBlockTab]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg = { sender: "user", text: textToSend, time: new Date().toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit', hour12: false }) };
    setChatbotMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setIsBotTyping(true);

    // Process matching reply
    setTimeout(() => {
      let botReplyText = "";
      const lower = textToSend.toLowerCase();

      if (lower.includes("hello") || lower.includes("hi") || lower.includes("नमस्ते") || lower.includes("हाए") || lower.includes("हेलो")) {
        botReplyText = "नमस्ते! मैं हूँ 'साइबर मित्र'। आज विद्यालय साइबर क्लब में आप क्या सीखना चाहते हैं? मुझे नीचे दिए गए किसी भी प्रश्न पर पूछ सकते हैं!";
      } else if (lower.includes("password") || lower.includes("पासवर्ड") || lower.includes("सुरक्षित")) {
        botReplyText = "हमेशा कम से कम 12 अक्षरों का जटिल पासवर्ड चुनें जिसमें बड़े-छोटे अक्षर (A-a), नंबर (0-9) और स्पेशल कैरेक्टर्स (@, #, $) हों। कभी भी अपना पासवर्ड मित्रों से साझा न करें!";
      } else if (lower.includes("youtube") || lower.includes("यूट्यूब") || lower.includes("वीडियो") || lower.includes("ड्राइव") || lower.includes("drive")) {
        botReplyText = "हमारे 'स्मार्ट स्कूल ऑटो-मीडिया कनवर्टर' (Block 01 के अंत में) का प्रयोग करें! वहाँ कोई भी साधारण यूट्यूब लिंक या गूगल ड्राइव व्यूवर लिंक पेस्ट करने पर वह बिना किसी एरर के आटोमेटिक एम्बेड हो जाता है!";
      } else if (lower.includes("bubble") || lower.includes("सॉर्ट") || lower.includes("sorting") || lower.includes("सॉर्टिंग")) {
        botReplyText = "बबल सॉर्ट (Bubble Sort) सूची में आस-पास के तत्वों की निरंतर तुलना और फेरबदल करके काम करता है। 'डेटा माइनर' (Block 03) में इसके स्टेप्स और सिमुलेशन को खुद चलकर देखें!";
      } else if (lower.includes("gate") || lower.includes("गेट") || lower.includes("logic") || lower.includes("लॉजिक")) {
        botReplyText = "लॉजिक गेट्स डिजिटल इलेक्ट्रॉनिक्स की नींव हैं। AND गेट तभी आउटपुट 1 देगा जब दोनों इनपुट चालू हों, जबकि OR गेट किसी भी एक इनपुट के चालू होने पर 1 देता है। 'लॉजिक आर्किटेक्ट' (Block 05) में इसका live परीक्षण करें!";
      } else if (lower.includes("cyber") || lower.includes("सुरक्षा") || lower.includes("attack") || lower.includes("अटैक") || lower.includes("सुरक्षित")) {
        botReplyText = "इंटरनेट पर सुरक्षित रहने का मूल नियम है—अन्तरिक्ष में अज्ञात लिंक्स पर क्लिक न करना, हमेशा सुरक्षित नेटवर्क पर रहना, और किसी भी संदिग्ध स्थिति में विद्यालय के शिक्षकों या अभिभावकों को बताना!";
      } else if (lower.includes("quiz") || lower.includes("क्विज") || lower.includes("प्रमाणपत्र") || lower.includes("badge")) {
        botReplyText = "विद्यालय की डिजिटल नागरिकता का प्रमाणपत्र पाने के लिए नीचे स्थित 'Safe Digital Citizenship Certifications Quiz' में सभी सवालों के सही उत्तर दें और अपना एक्सक्लूसिव साइबर बैच लॉक करें!";
      } else {
        botReplyText = "बहुत ही शानदार सवाल! पीएम श्री विद्यालय का साइबर क्लब बच्चों को जिम्मेदार नागरिक और कुशल कोडर बनाना चाहता है। क्या आप ब्लॉक 1 से 5 में से किसी गतिविधि के बारे में विशेष जानकारी चाहते हैं?";
      }

      const botMsg = { sender: "bot", text: botReplyText, time: new Date().toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit', hour12: false }) };
      setChatbotMessages((prev) => [...prev, botMsg]);
      setIsBotTyping(false);
    }, 850);
  };

  // Simulated live clock representing 2026-05-31 UTC criteria from prompt
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleString("en-US", { timeZone: "UTC" }) + " UTC");
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const navigationSections = [
    { id: "content", name: "01. Digital Creators", icon: Video, color: "text-pink-400", desc: "वीडियो पोस्टर संपादन और मीडिया कनवर्टर", expert: "प्रो. अनिल शर्मा" },
    { id: "cyber", name: "02. Cyber Sentinels", icon: ShieldAlert, color: "text-cyan-400", desc: "सुरक्षित पासवर्ड और एंटी-फिशिंग कवच", expert: "डॉ. मीनाक्षी राव" },
    { id: "data", name: "03. Data Miners", icon: Database, color: "text-emerald-400", desc: "एल्गोरिदम सॉर्टिंग और डेटा चरण", expert: "इं. राजेश गुप्ता" },
    { id: "hardware", name: "04. Hardware Hackers", icon: Cpu, color: "text-orange-400", desc: "स्मार्ट इलेक्ट्रॉनिक्स और सर्किट बोर्ड", expert: "प्रो. विनीत सक्सेना" },
    { id: "logic", name: "05. Logic Architects", icon: Binary, color: "text-purple-400", desc: "डिजिटल तर्कशास्त्र और सर्किट गेट्स", expert: "डॉ. अंजलि चतुर्वेदी" },
  ];

  const handleSetTab = (secId: string) => {
    setActiveBlockTab(secId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Dynamic CSS Overrides for Light and Custom Theme Setup
  let themeStyles = "";
  if (theme === "light") {
    themeStyles = `
      html, body {
        background: radial-gradient(circle, #fffaf4 0%, #fff3e5 100%) !important;
        color: #0f172a !important;
      }
      .bg-indigo-950/15 {
        background-color: rgba(255, 153, 51, 0.08) !important;
      }
      .bg-[#07080c]/80 {
        background-color: rgba(255, 255, 255, 0.9) !important;
        border-bottom: 2px solid #ff9933 !important;
      }
      .bg-[#07080c], .bg-[#0b0c10], .bg-[#0d0e15], .bg-[#040508], .bg-black/90, .bg-[#0c0e14] {
        background-color: #ffffff !important;
        color: #0f172a !important;
        border-color: #fbd38d !important;
      }
      .bg-[#0b0c10]/40, .bg-black/40 {
        background-color: #fff9f0 !important;
        border: 2px solid #ff9933/30 !important;
      }
      .border-white/\\[0\\.05\\], .border-white/\\[0\\.04\\], .border-white/\\[0\\.06\\], .border-white/\\[0\\.08\\], .border-white/\\[0\\.1\\], .border-white/10 {
        border-color: #fed7aa !important;
      }
      .border-indigo-500/20, .border-indigo-500/30, .border-indigo-500/40 {
        border: 2px solid #ff9933 !important;
      }
      .text-gray-100 { color: #1e293b !important; }
      .text-gray-200 { color: #334155 !important; }
      .text-gray-300 { color: #475569 !important; }
      .text-gray-400 { color: #64748b !important; }
      .text-gray-500 { color: #94a3b8 !important; }
      .text-white { color: #0f172a !important; }
      .text-indigo-300 { color: #ea580c !important; }
      .text-indigo-400 { color: #c2410c !important; }
      .bg-white/\\[0\\.02\\], .bg-white/\\[0\\.03\\] {
        background-color: #fdf6ec !important;
        border-color: #ffedd5 !important;
      }
      .bg-indigo-600 {
        background-color: #ff9933 !important;
        color: #ffffff !important;
      }
      .bg-indigo-600:hover {
        background-color: #ea580c !important;
      }
      .bg-indigo-950/20 {
        background-color: #fff2e0 !important;
        color: #c2410c !important;
      }
      .bg-indigo-500/10 {
        background-color: #ffedd5 !important;
        color: #c2410c !important;
      }
      .cyber-grid {
        background-image: linear-gradient(to right, rgba(249, 115, 22, 0.08) 1px, transparent 1px),
                          linear-gradient(to bottom, rgba(249, 115, 22, 0.08) 1px, transparent 1px) !important;
      }
      /* Beautiful Saffron Green ribbon around inputs */
      input, select, textarea {
        background-color: #ffffff !important;
        color: #0f172a !important;
        border: 1.5px solid #ff9933 !important;
      }
      /* Interactive active badge borders */
      .bg-indigo-950/40 {
        background-color: #fffaf0 !important;
        border-color: #138808 !important;
        color: #138808 !important;
      }
    `;
  } else if (theme === "custom") {
    let accentHex = "#10B981";
    let accentHover = "#059669";
    let accentLight = "rgba(16, 185, 129, 0.1)";
    let accentBorder = "rgba(16, 185, 129, 0.3)";

    if (customAccent === "saffron") {
      accentHex = "#f97316"; accentHover = "#ea580c"; accentLight = "rgba(249, 115, 22, 0.1)"; accentBorder = "rgba(249, 115, 22, 0.3)";
    } else if (customAccent === "blue") {
      accentHex = "#3b82f6"; accentHover = "#2563eb"; accentLight = "rgba(59, 130, 246, 0.1)"; accentBorder = "rgba(59, 130, 246, 0.3)";
    } else if (customAccent === "green") {
      accentHex = "#10b981"; accentHover = "#059669"; accentLight = "rgba(16, 185, 129, 0.1)"; accentBorder = "rgba(16, 185, 129, 0.3)";
    } else if (customAccent === "purple") {
      accentHex = "#8b5cf6"; accentHover = "#7c3aed"; accentLight = "rgba(139, 92, 246, 0.1)"; accentBorder = "rgba(139, 92, 246, 0.3)";
    } else if (customAccent === "crimson") {
      accentHex = "#ec4899"; accentHover = "#db2777"; accentLight = "rgba(236, 72, 153, 0.1)"; accentBorder = "rgba(236, 72, 153, 0.3)";
    }

    let bgStyle = "";
    if (customBg === "midnight") {
      bgStyle = `
        html, body {
          background: radial-gradient(circle at top, #090b11 0%, #030406 100%) !important;
          color: #f3f4f6 !important;
        }
      `;
    } else if (customBg === "sand") {
      bgStyle = `
        html, body {
          background: linear-gradient(135deg, #fdf6ec 0%, #faecd7 100%) !important;
          color: #2b1f0d !important;
        }
        .text-gray-100, .text-white { color: #2b1f0d !important; }
        .text-gray-400 { color: #5c4322 !important; }
        .bg-[#07080c], .bg-[#0b0c10], .bg-black/90, .bg-[#0d0e15] {
          background-color: #ffffff !important;
          color: #2b1f0d !important;
        }
        .bg-white\\/\\[0\\.02\\], .bg-[#0b0c10]\\/40 {
          background-color: #fefcf9 !important;
          border-color: #f3e6d3 !important;
        }
      `;
    } else if (customBg === "sage") {
      bgStyle = `
        html, body {
          background: radial-gradient(circle at top, #f2faf4 0%, #e5f5e8 100%) !important;
          color: #11341a !important;
        }
        .text-gray-100, .text-white { color: #11341a !important; }
        .text-gray-400 { color: #205c2f !important; }
        .bg-[#07080c], .bg-[#0b0c10], .bg-black/90, .bg-[#0d0e15] {
          background-color: #ffffff !important;
          color: #11341a !important;
        }
        .bg-white\\/\\[0\\.02\\], .bg-[#0b0c10]\\/40 {
          background-color: #f5faf6 !important;
          border-color: #cde6d2 !important;
        }
      `;
    } else if (customBg === "aurora") {
      bgStyle = `
        html, body {
          background: linear-gradient(180deg, #021a11 0%, #010805 100%) !important;
          color: #e0f2f1 !important;
        }
      `;
    }

    themeStyles = `
      ${bgStyle}
      .text-indigo-400, .text-indigo-300, .text-indigo-200 {
        color: ${accentHex} !important;
      }
      .bg-indigo-600 {
        background-color: ${accentHex} !important;
        color: #ffffff !important;
      }
      .bg-indigo-600:hover {
        background-color: ${accentHover} !important;
      }
      .border-indigo-500/20, .border-indigo-500/30, .border-indigo-500/40 {
        border-color: ${accentBorder} !important;
      }
      .bg-indigo-500/10 {
        background-color: ${accentLight} !important;
        color: ${accentHex} !important;
      }
      .bg-indigo-950/20 {
        background-color: ${accentLight} !important;
        color: ${accentHex} !important;
      }
    `;
  }

  return (
    <div className={`min-h-screen font-sans selection:bg-indigo-500 selection:text-white ${theme === "light" ? "theme-light text-gray-900 bg-[#fffaf4]" : "text-gray-100 bg-[#07080c]"}`}>
      <style>{themeStyles}</style>

      {/* Tricolor Ribbon on top for Colorful Light Theme */}
      {theme === "light" && (
        <div className="h-1.5 w-full bg-gradient-to-r from-[#ff9933] via-white to-[#138808] sticky top-0 z-50"></div>
      )}
      
      {/* Sleek Top Cyber Ribbon Headings */}
      <div className="bg-black/95 border-b border-white/[0.05] sticky top-0 z-50 backdrop-blur-md px-4 md:px-8 py-3.5 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="relative">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 absolute -top-0.5 -right-0.5 animate-ping"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 absolute -top-0.5 -right-0.5"></span>
            <GraduationCap className="w-6 h-6 text-indigo-400" />
          </div>
          <div className="text-left select-none">
            <h1 className="text-sm font-display font-bold tracking-tight text-white leading-tight uppercase">PM Shri Vidyalaya</h1>
            <p className="text-[10px] font-mono text-gray-400 leading-none tracking-widest">// Cyber Club Portfolio</p>
          </div>
        </div>

        {/* Live system metadata stats + INTERACTIVE THEME SELECTOR */}
        <div className="flex items-center gap-4 md:gap-6 text-[10px] font-mono text-gray-400 uppercase tracking-widest relative z-50">
          
          {/* Quick theme drop selector right on top banner */}
          <div className="relative">
            <button
              onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
              className="flex items-center gap-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-bold px-3 py-1.5 rounded-md text-[10px] uppercase tracking-wider cursor-pointer transition-all"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>थीम: {theme}</span>
              <ChevronDown className="w-3 h-3 text-gray-500" />
            </button>

            {isThemeMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-[#0d0e15] border border-indigo-500/40 rounded-xl p-3 shadow-xl z-50 normal-case font-sans text-xs flex flex-col gap-2 text-left">
                <div className="flex justify-between items-center border-b border-white/10 pb-1.5 mb-1">
                  <span className="font-bold text-white text-xs">रंगमंच कस्टमाइजेशन</span>
                  <button onClick={() => setIsThemeMenuOpen(false)} className="text-gray-400 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-col gap-1.5">
                  <button
                    onClick={() => { setTheme("dark"); setIsThemeMenuOpen(false); }}
                    className={`flex items-center gap-2 p-2 rounded-lg text-left text-xs transition-colors ${theme === "dark" ? "bg-indigo-600 text-white font-bold" : "text-gray-300 hover:bg-white/5"}`}
                  >
                    <span>🌌</span>
                    <span>डार्क साइबर (Cosmic Dark)</span>
                  </button>

                  <button
                    onClick={() => { setTheme("light"); setIsThemeMenuOpen(false); }}
                    className={`flex items-center gap-2 p-2 rounded-lg text-left text-xs transition-colors ${theme === "light" ? "bg-amber-600 text-white font-bold" : "text-gray-300 hover:bg-white/5"}`}
                  >
                    <span>🌸</span>
                    <span>कलरफुल लाइट (Vibrant Light)</span>
                  </button>

                  <button
                    onClick={() => { setTheme("custom"); }}
                    className={`flex items-center gap-2 p-2 rounded-lg text-left text-xs transition-colors ${theme === "custom" ? "bg-emerald-600 text-white font-bold" : "text-gray-300 hover:bg-white/5"}`}
                  >
                    <span>⚙️</span>
                    <span>कस्टम सैंडबॉक्स (Custom Sandbox)</span>
                  </button>
                </div>

                {theme === "custom" && (
                  <div className="border-t border-white/10 pt-2 mt-1.5 space-y-2">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-gray-500 uppercase block">मुख्य एक्सेन्ट (Accent Color):</span>
                      <div className="flex gap-2">
                        {[
                          { id: "saffron", color: "bg-orange-500 border-orange-350", label: "केसरी" },
                          { id: "blue", color: "bg-blue-500 border-blue-350", label: "नीला" },
                          { id: "green", color: "bg-emerald-500 border-emerald-350", label: "हरा" },
                          { id: "purple", color: "bg-purple-500 border-purple-350", label: "बैंगनी" },
                          { id: "crimson", color: "bg-pink-500 border-pink-350", label: "गुलाबी" }
                        ].map((acc) => (
                          <button
                            key={acc.id}
                            title={acc.label}
                            onClick={() => setCustomAccent(acc.id)}
                            className={`w-6 h-6 rounded-full border-2 ${acc.color} transition-all ${customAccent === acc.id ? "scale-125 ring-2 ring-indigo-400" : "opacity-60 hover:opacity-100"}`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-gray-500 uppercase block">पृष्ठभूमि कस्टमाइज़र (Backdrop):</span>
                      <div className="grid grid-cols-2 gap-1.5">
                        {[
                          { id: "midnight", label: "🌌 ब्रह्मांड" },
                          { id: "sand", label: "🏜️ मरुथल" },
                          { id: "sage", label: "🌿 नीलगिरि" },
                          { id: "aurora", label: "🟢 ध्रुवीय" }
                        ].map((bg) => (
                          <button
                            key={bg.id}
                            onClick={() => setCustomBg(bg.id)}
                            className={`px-2 py-1 rounded text-[10px] font-medium border text-center transition-colors ${customBg === bg.id ? "border-indigo-400 bg-indigo-500/10 text-indigo-300" : "border-white/15 text-gray-400 hover:text-white"}`}
                          >
                            {bg.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="hidden lg:flex items-center gap-1.5 bg-white/[0.02] border border-white/[0.04] px-2.5 py-1 rounded-md">
            <span className="text-indigo-400 font-bold">NODE:</span>
            <span>CYBER_CORE</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 bg-white/[0.02] border border-white/[0.04] px-2.5 py-1 rounded-md text-[9px]">
            <span>{currentTime || "2026-05-31 17:30 UTC"}</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => handleSetTab("report-card")}
            className="px-3.5 py-1 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 font-bold text-white font-display text-[9px] rounded-full flex items-center gap-1 shadow-md transition-colors cursor-pointer uppercase tracking-widest"
          >
            <span>शिक्षण रिपोर्ट</span>
            <Award className="w-3 h-3" />
          </motion.button>
        </div>
      </div>

      {/* Cyber Hero Banner Block - ONLY render on the Main Dashboard or "Show All" views */}
      {(activeBlockTab === "dashboard" || activeBlockTab === "all") && (
        <header className="relative py-16 md:py-24 px-6 md:px-12 bg-gradient-to-b from-indigo-950/15 via-[#0c0d13] to-transparent border-b border-white/[0.04] overflow-hidden">
          {/* Decorative Grid backdrop */}
          <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none"></div>
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 font-mono text-xs border border-indigo-500/20 uppercase"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Student Playground</span>
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-400">
              Cyber Club Portfolio
            </h2>
            <p className="text-gray-400 font-sans text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              Unveiling creativity, cybersecurity modeling, database structures, physical computing loops, and discrete logical gating. Built by young digital learners at **PM Shri Vidyalaya**.
            </p>

            {/* Core Analytics Infographic strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6">
              {[
                { val: "5 Active Blocks", label: "Specialty Labs", icon: Zap, color: "text-amber-400" },
                { val: "Grade IX - XII", label: "Vidyalaya Cohorts", icon: GraduationCap, color: "text-cyan-400" },
                { val: "25+ Cadets", label: "Innovative Creators", icon: ShieldCheck, color: "text-purple-400" },
                { val: "Safe Net Tech", label: "Core Foundations", icon: BookOpen, color: "text-pink-400" },
              ].map((stat, i) => {
                const IconComp = stat.icon;
                return (
                  <div key={i} className="bg-black/40 border border-white/[0.05] rounded-xl p-3 text-center relative">
                    <div className="absolute top-2 right-2 opacity-20">
                      <IconComp className={`w-4 h-4 ${stat.color}`} />
                    </div>
                    <div className="text-sm font-display font-extrabold text-white">{stat.val}</div>
                    <div className="text-[10px] font-mono text-gray-500 mt-0.5 uppercase tracking-wide">{stat.label}</div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-center gap-3 pt-6 flex-wrap">
              <button
                onClick={() => handleSetTab("content")}
                className="py-2.5 px-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-display font-medium transition-all shadow-md active:scale-98 flex items-center gap-1.5 cursor-pointer"
              >
                <span>Explore Interactive Labs</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleSetTab("report-card")}
                className="py-2.5 px-5 border border-white/[0.08] hover:border-indigo-500 bg-white/[0.01] hover:bg-white/[0.05] rounded-xl text-xs font-display font-medium transition-colors text-gray-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
              >
                <span>Bilingual Report Card 📄</span>
              </button>
            </div>
          </div>

          <div className="flex justify-center mt-12 animate-bounce">
            <ChevronDown className="w-6 h-6 text-gray-500" />
          </div>
        </header>
      )}

      {/* Floating navigation bar view switcher */}
      <nav className="sticky top-[73px] z-40 bg-[#07080c]/80 backdrop-blur-md border-b border-white/[0.05] py-2.5 px-4 flex flex-wrap justify-center gap-2">
        <button
          onClick={() => handleSetTab("dashboard")}
          className={`px-3 py-1.5 rounded-lg text-xs font-sans font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
            activeBlockTab === "dashboard"
              ? "bg-indigo-600 border-indigo-500 text-white shadow-md"
              : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
          }`}
        >
          🏠 मुख्य डैशबोर्ड
        </button>

        <button
          onClick={() => handleSetTab("all")}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer ${
            activeBlockTab === "all"
              ? "bg-white/10 border-white text-white font-bold"
              : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
          }`}
        >
          📁 Show All Labs
        </button>

        <button
          onClick={() => handleSetTab("report-card")}
          className={`px-3 py-1.5 rounded-lg text-xs font-sans font-extrabold border transition-all cursor-pointer flex items-center gap-1 ${
            activeBlockTab === "report-card"
              ? "bg-indigo-600 border-indigo-400 text-white font-bold shadow-md shadow-indigo-500/20"
              : "border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/15 hover:text-white"
          }`}
        >
          <span>📜 प्रगति रिपोर्ट (Report Card)</span>
        </button>

        <div className="h-5 w-[1px] bg-white/10 self-center hidden md:block"></div>

        {navigationSections.map((item) => {
          const IconComp = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => handleSetTab(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer flex items-center gap-1.5 ${
                activeBlockTab === item.id
                  ? "bg-indigo-950/40 border-indigo-500 text-indigo-300 font-bold shadow-sm"
                  : "border-transparent text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <IconComp className={`w-3.5 h-3.5 ${item.color}`} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* The Main View / Page Controller */}
      <main className="space-y-12 pb-24">
        
        {/* VIEW 1: MASTER LAB DIRECTORY BENTO-GRID */}
        {activeBlockTab === "dashboard" && (
          <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 space-y-12">
            
            {/* Visual Intro Ribbon */}
            <div className="text-center md:text-left space-y-2 mt-4">
              <h3 className="text-lg md:text-2xl font-display font-extrabold text-white tracking-tight">🔬 पीएम श्री विद्यालय साइबर प्रायोगिक प्रयोगशालाएं (Activity Lab Blocks)</h3>
              <p className="text-xs md:text-sm text-gray-450 leading-relaxed">
                नीचे दी गई किसी भी विशिष्ट प्रयोगशाला में प्रवेश करें। प्रत्येक लैब का अपना <strong>समर्पित स्वतंत्र पेज</strong>, लाइव सिमुलेटर एवं छात्र अभ्यास तालिका है!
              </p>
            </div>

            {/* Bento Grid Directory of Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {navigationSections.map((sec, idx) => {
                const IconComponent = sec.icon;
                return (
                  <div
                    key={sec.id}
                    className="group bg-black/40 border border-white/[0.05] rounded-2xl p-5 hover:border-indigo-500/40 hover:shadow-[0_8px_25px_rgba(99,102,241,0.1)] transition-all flex flex-col justify-between gap-6 relative overflow-hidden"
                  >
                    {/* Corner index numbering */}
                    <span className="absolute top-4 right-4 text-[10px] font-mono text-gray-600 font-bold">
                      LAB BLOCK #0{idx + 1}
                    </span>

                    <div className="space-y-4">
                      {/* Badge / Colored Icon ring */}
                      <div className={`p-2.5 rounded-xl w-fit ${
                        sec.id === "content" ? "bg-pink-500/10 text-pink-400" :
                        sec.id === "cyber" ? "bg-cyan-500/10 text-cyan-400" :
                        sec.id === "data" ? "bg-emerald-500/10 text-emerald-400" :
                        sec.id === "hardware" ? "bg-orange-500/10 text-orange-400" :
                        "bg-purple-500/10 text-purple-400"
                      }`}>
                        <IconComponent className="w-6 h-6" />
                      </div>

                      <div className="space-y-1.5">
                        <h4 className="text-base font-display font-bold text-white group-hover:text-indigo-300 transition-colors">
                          {sec.name}
                        </h4>
                        <p className="text-xs text-indigo-400/90 font-mono tracking-wide">
                          विशेषज्ञ: {sec.expert} (Assignee Mentor)
                        </p>
                        <p className="text-xs text-gray-400 leading-relaxed pt-1.5">
                          {sec.desc}. व्यावहारिक कोडिंग प्रोजेक्ट्स और सिमुलेशन के साथ अपनी स्किल्स अपग्रेड करें।
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/[0.04] flex items-center justify-between">
                      <span className="text-[10px] font-mono text-gray-500">
                        Grade Cohort: IX - XII
                      </span>
                      <button
                        onClick={() => handleSetTab(sec.id)}
                        className="py-1.5 px-3.5 bg-indigo-500/10 hover:bg-indigo-600 text-indigo-300 hover:text-white rounded-lg text-[10px] font-sans font-bold transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <span>प्रवेश करें →</span>
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Special Bento Block Card: Report Card gateway */}
              <div className="group bg-gradient-to-br from-indigo-950/20 to-black/60 border border-amber-500/30 rounded-2xl p-5 hover:border-amber-400 transition-all flex flex-col justify-between gap-6 relative md:col-span-2 lg:col-span-1">
                <span className="absolute top-4 right-4 text-[10px] font-mono text-amber-500/80 font-bold">
                  Bilingual Evaluation
                </span>

                <div className="space-y-4">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 w-fit">
                    <FileSpreadsheet className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-base font-display font-bold text-white group-hover:text-amber-300 transition-colors">
                      Bilingual Progressive Report Card
                    </h4>
                    <p className="text-xs text-amber-400 font-mono">
                      मूल्यांकन और प्रगति पत्रक (Print Ready)
                    </p>
                    <p className="text-xs text-gray-450 leading-relaxed pt-1.5">
                      सभी प्रयोगशालाओं के शिक्षण परिणामों, तिथियों, पूर्ण विषयों और ग्रेडिंग का द्विभाषी विस्तृत रिकॉर्ड। पीडीएफ डाउनलोड और प्रिंट करने के टूल्स से लैस।
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.04] flex items-center justify-between">
                  <span className="text-[10px] font-mono text-gray-500">
                    Bilingual / Print PDF
                  </span>
                  <button
                    onClick={() => handleSetTab("report-card")}
                    className="py-1.5 px-3.5 bg-amber-500/10 hover:bg-amber-600 text-amber-300 hover:text-white rounded-lg text-[10px] font-sans font-bold transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <span>रिपोर्ट पत्रक खोलें 📄</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Dashboard Bottom Core Units: Quiz, Gallery, Admin Panel */}
            <div className="border-t border-white/[0.05] pt-12 space-y-12">
              {/* Persisted Student Project Gallery */}
              <div id="section-gallery">
                <ProjectGallery />
              </div>

              {/* Safe Digital Citizenship Certifications Quiz */}
              <div id="section-quiz">
                <CyberQuiz />
              </div>

              {/* Dynamic Admin Control Room */}
              <AdminPanel />
            </div>

          </div>
        )}

        {/* VIEW 2: ALL VIEWS CONTINUOUS SCROLL (Fallback for "Show All Labs") */}
        {activeBlockTab === "all" && (
          <div className="space-y-12">
            <DigitalContentCreators />
            <CyberSentinels />
            <DataMiners />
            <HardwareHackers />
            <LogicArchitects />
            <ReportCard />
            
            {/* Outer Global layouts */}
            <div className="max-w-6xl mx-auto px-4 md:px-8 pt-4 space-y-12">
              <ProjectGallery />
              <CyberQuiz />
              <AdminPanel />
            </div>
          </div>
        )}

        {/* VIEW 3: DEDICATED REPORT CARD PAGE */}
        {activeBlockTab === "report-card" && (
          <div className="max-w-5xl mx-auto px-4 md:px-8 py-6 space-y-6">
            <div className="flex justify-between items-center bg-black/20 border border-white/[0.04] p-3.5 rounded-xl">
              <button
                onClick={() => handleSetTab("dashboard")}
                className="flex items-center gap-1.5 text-xs text-indigo-350 hover:text-indigo-200 transition-colors font-bold cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>← मुख्य डैशबोर्ड पर वापस आएं (Back to Master Dashboard)</span>
              </button>
              <span className="text-[9px] font-mono text-gray-500">PM SHRI REPORT CARD CONTAINER</span>
            </div>

            <ReportCard />
          </div>
        )}

        {/* VIEW 4: SEPARATE INDIVIDUAL DETAILED BLOCK PAGES */}
        {!["all", "dashboard", "report-card"].includes(activeBlockTab) && (
          <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 space-y-8 animate-fadeIn">
            
            {/* Quick breadcrumbs bar */}
            <div className="flex justify-between items-center bg-black/30 border border-white/[0.05] p-3.5 rounded-xl">
              <button
                onClick={() => handleSetTab("dashboard")}
                className="flex items-center gap-1.5 text-xs text-indigo-300 hover:text-indigo-200 transition-all font-bold cursor-pointer"
              >
                <ChevronLeft className="w-4.5 h-4.5" />
                <span>← मुख्य डैशबोर्ड (Back to Directory Dashboard)</span>
              </button>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                  Lab Terminal #0{navigationSections.findIndex((s) => s.id === activeBlockTab) + 1}
                </span>
              </div>
            </div>

            {/* Specialty Lab Premium Header */}
            {(() => {
              const currentLab = navigationSections.find((s) => s.id === activeBlockTab);
              const targetBlock = blocks.find((b) => b.id === activeBlockTab);
              const LabIcon = currentLab?.icon || Video;
              
              return (
                <div className="bg-gradient-to-r from-indigo-950/20 via-black/40 to-transparent p-6 rounded-2xl border border-white/[0.05] flex flex-wrap justify-between items-center gap-6 relative overflow-hidden">
                  <div className="space-y-2 relative z-10">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-2 rounded-lg ${
                        activeBlockTab === "content" ? "bg-pink-500/10 text-pink-400" :
                        activeBlockTab === "cyber" ? "bg-cyan-500/10 text-cyan-400" :
                        activeBlockTab === "data" ? "bg-emerald-500/10 text-emerald-400" :
                        activeBlockTab === "hardware" ? "bg-orange-500/10 text-orange-400" :
                        "bg-purple-500/10 text-purple-400"
                      }`}>
                        <LabIcon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-300 font-bold">
                        PM SHRI Specialty Lab Room
                      </span>
                    </div>

                    <h2 className="text-xl md:text-3xl font-display font-black tracking-tight text-white leading-tight">
                      {targetBlock?.title || currentLab?.name}
                    </h2>
                    <p className="text-xs text-gray-450 leading-relaxed max-w-2xl">
                      {targetBlock?.tagline || "विद्यार्थियों को डिजिटल कौशल और कोडिंग में सक्षम बनाने वाला अनूठा प्लेटफार्म।"}
                    </p>
                    <p className="text-xs text-indigo-400/90 font-mono pt-1">
                      🔬 प्रभारी विशेषज्ञ व्याख्याता: <strong>{currentLab?.expert}</strong>
                    </p>
                  </div>

                  <div className="flex gap-4 relative z-10">
                    <div className="bg-white/5 border border-white/10 p-3 rounded-xl text-center min-w-[90px]">
                      <span className="text-[10px] text-indigo-400 font-bold block uppercase font-mono">Cohort</span>
                      <span className="text-xs font-bold text-white">IX - XII</span>
                    </div>
                    <div className="bg-white/5 border border-white/10 p-3 rounded-xl text-center min-w-[90px]">
                      <span className="text-[10px] text-emerald-400 font-bold block uppercase font-mono">Sim Link</span>
                      <span className="text-xs font-bold text-white">Online 🟢</span>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* LAB BLOCK INTERACTIVE COMPONENT TERMINAL */}
            <div className="bg-black/35 border border-white/[0.06] rounded-2xl p-1 md:p-3 shadow-2xl relative overflow-hidden">
              {activeBlockTab === "content" && <DigitalContentCreators />}
              {activeBlockTab === "cyber" && <CyberSentinels />}
              {activeBlockTab === "data" && <DataMiners />}
              {activeBlockTab === "hardware" && <HardwareHackers />}
              {activeBlockTab === "logic" && <LogicArchitects />}
            </div>

            {/* DEDICATED STUDENT FIELD PORTFOLIO WORKSPACE FOR THIS BLOCK */}
            {(() => {
              const targetBlock = blocks.find((b) => b.id === activeBlockTab) || blocks[0];
              return (
                <div className="bg-black/40 border border-white/[0.05] p-6 rounded-2xl space-y-6">
                  <div className="flex justify-between items-center border-b border-white/[0.05] pb-4 flex-wrap gap-4">
                    <div>
                      <h3 className="text-base font-display font-extrabold text-white">
                        📋 छात्र गतिविधि लॉग (Logged Student Activities Workspace)
                      </h3>
                      <p className="text-xs text-gray-400 pt-0.5">
                        इस समर्पित प्रयोगशाला ब्लॉक के लिए विद्यालय के विद्यार्थियों द्वारा सिद्ध अभ्यास व कोडिंग इतिहास।
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        const actTitle = prompt("व्यावहारिक अभ्यास शीर्षक (Activity Title):", "नया सुरक्षित कोडिंग प्रयोग");
                        const actDesc = prompt("विवरण (Description):", "छात्रों द्वारा सुरक्षित वातावरण में संपादित किया गया प्रोजेक्ट अभ्यास कार्यभार।");
                        const difficultyInput = prompt("कठिनाई स्तर (Difficulty - Choose 'Beginner', 'Intermediate', 'Advanced'):", "Intermediate") as any;
                        if (actTitle && actDesc) {
                          addActivity(targetBlock.id, {
                            title: actTitle,
                            desc: actDesc,
                            iconName: "CheckCircle",
                            difficulty: ["Beginner", "Intermediate", "Advanced"].includes(difficultyInput) ? difficultyInput : "Intermediate"
                          });
                        }
                      }}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold font-display text-xs rounded-xl flex items-center gap-1.5 shadow-md transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>नई गतिविधि जोड़ें (+ Activity)</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {!targetBlock?.activities || targetBlock.activities.length === 0 ? (
                      <div className="col-span-2 py-10 text-center text-gray-500 text-xs italic">
                        कोई गतिविधि दर्ज नहीं है। अभी ऊपर बटन दबाकर प्रथम छात्र अभ्यास कार्य लॉग करें!
                      </div>
                    ) : (
                      targetBlock.activities.map((act) => (
                        <div key={act.id} className="p-4 bg-white/[0.02] border border-white/[0.05] rounded-xl flex flex-col justify-between gap-4 hover:border-indigo-500/40 transition-all relative">
                          <div className="space-y-1.5">
                            <div className="flex justify-between items-start gap-3">
                              <h4 className="font-display font-semibold text-white/95 text-xs">
                                {act.title}
                              </h4>
                              <span className={`text-[8.5px] px-2 py-0.5 rounded font-mono font-bold ${
                                act.difficulty === "Advanced" ? "bg-red-500/15 text-red-400 border border-red-500/30" :
                                act.difficulty === "Intermediate" ? "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30" :
                                "bg-green-500/15 text-green-400 border border-green-500/30"
                              }`}>
                                {act.difficulty}
                              </span>
                            </div>
                            <p className="text-[11px] text-gray-400 leading-relaxed font-sans">
                              {act.desc}
                            </p>
                          </div>

                          <div className="border-t border-white/[0.04] pt-2.5 flex justify-between items-center text-[9px] font-mono">
                            <span className="text-indigo-400">ID: {act.id}</span>
                            <button
                              onClick={() => deleteActivity(targetBlock.id, act.id)}
                              className="text-gray-500 hover:text-red-400 p-1 rounded hover:bg-red-500/10 transition-colors"
                              title="हटाएं"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Multi-page Lab Footer Navigator */}
                  <div className="pt-6 border-t border-white/[0.05] flex justify-between items-center gap-4 flex-wrap">
                    <button
                      onClick={() => {
                        const curIdx = navigationSections.findIndex((n) => n.id === activeBlockTab);
                        const prevIdx = curIdx === 0 ? navigationSections.length - 1 : curIdx - 1;
                        handleSetTab(navigationSections[prevIdx].id);
                      }}
                      className="px-4 py-2 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 text-xs text-gray-300 font-sans rounded-xl transition-colors cursor-pointer"
                    >
                      ← पिछली लैब (Previous Lab)
                    </button>

                    <button
                      onClick={() => handleSetTab("dashboard")}
                      className="px-5 py-2 bg-indigo-600/15 hover:bg-indigo-600/25 border border-indigo-500/35 text-indigo-300 text-xs font-bold rounded-xl transition-all cursor-pointer font-sans"
                    >
                      मुख्य संवादात्मक डैशबोर्ड देखें
                    </button>

                    <button
                      onClick={() => {
                        const curIdx = navigationSections.findIndex((n) => n.id === activeBlockTab);
                        const nextIdx = curIdx === navigationSections.length - 1 ? 0 : curIdx + 1;
                        handleSetTab(navigationSections[nextIdx].id);
                      }}
                      className="px-4 py-2 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 text-xs text-gray-300 font-sans rounded-xl transition-colors cursor-pointer font-sans"
                    >
                      अगली लैब (Next Lab) →
                    </button>
                  </div>
                </div>
              );
            })()}

          </div>
        )}

      </main>

      {/* Futuristic footer layout */}
      <footer className="bg-[#040508] border-t border-white/[0.05] py-12 px-6 md:px-12 text-center text-xs text-gray-500 relative">
        <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none"></div>

        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex justify-center items-center gap-2">
            <GraduationCap className="w-5 h-5 text-gray-400" />
            <span className="font-display font-extrabold text-white uppercase tracking-wider text-sm">PM Shri Vidyalaya Digital Hub</span>
          </div>

          <p className="text-gray-400 max-w-xl mx-auto leading-relaxed">
            Encouraging collaboration, ethical cybersecurity standards, innovative database aggregates, physical electronic assembly, and clean algorithmic architectures.
          </p>

          <div className="flex justify-center gap-3 text-gray-500 font-mono text-[10px] uppercase">
            <span>● Digital Citizenship Core</span>
            <span>● CC Licensing BY-NC</span>
            <span>● Vidyalaya Outreach</span>
          </div>

          <div className="pt-6 border-t border-white/[0.04] text-[10px] font-mono">
            &copy; {new Date().getFullYear()} PM Shri Vidyalaya Cyber Club Fellowship. Safeguarding and inspiring safe digital engineering always.
          </div>
        </div>
      </footer>

      {/* 🛡️ Hindi Multi-step User Guide Modal (पॉपअप विंडो) */}
      <AnimatePresence>
        {showUserManual && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-[#0c0e14] border border-indigo-500/40 rounded-2xl p-6 shadow-[0_0_25px_rgba(99,102,241,0.25)] overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="flex items-center gap-3 mb-4 border-b border-white/[0.06] pb-3">
                <div className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400">
                  <HelpCircle className="w-5 h-5 animate-bounce" />
                </div>
                <div>
                  <h3 className="text-sm md:text-base font-display font-bold text-white uppercase tracking-wide">
                    🛡️ साइबर क्लब उपयोग मार्गदर्शिका (User Guide)
                  </h3>
                  <span className="text-[9px] font-mono text-indigo-300 block">PM SHRI SCHOLASTIC PORTFOLIO</span>
                </div>
              </div>

              <div className="space-y-3.5 max-h-[350px] overflow-y-auto pr-1 text-xs">
                <p className="text-gray-350 leading-relaxed">
                  नमस्ते विद्यार्थियों और शिक्षकों! <strong>PM SHRI विद्यालय साइबर क्लब पोर्टफोलियो पोर्टल</strong> में आपका स्वागत है। इस नए संवादात्मक अपडेट का उपयोग करने के लिए कृप्या नीचे लिखे निर्देशों को पढ़ें:
                </p>

                <div className="space-y-3 font-sans">
                  <div className="flex gap-2.5 items-start">
                    <span className="text-orange-400 font-bold shrink-0">A.</span>
                    <p className="text-gray-300 leading-relaxed">
                      <strong>🎨 गतिशील थीम स्विचर (Theme Selector):</strong> शीर्ष पर स्थित <strong>'थीम चुनें'</strong> ड्रॉपडाउन द्वारा आप क्लासिक डार्क मोड, अति-रंगीन लाइट मोड (PM SHRI ट्रेडिशनल राष्ट्रीय द्विरंग आधारित), अथवा कस्टम मोड में मुख्य एक्सेन्ट कलर और सूटेबल बैकग्राउंड का चयन कर सकते हैं।
                    </p>
                  </div>

                  <div className="flex gap-2.5 items-start">
                    <span className="text-pink-400 font-bold shrink-0">B.</span>
                    <p className="text-gray-300 leading-relaxed">
                      <strong>🔬 अलग-अलग लैब पेज (Dedicated Block Pages):</strong> प्रत्येक मुख्य ब्लॉक का अब एक <strong>स्वतंत्र और विशिष्ट पेज</strong> है। वहाँ लाइव सिम्युलेटर्स के साथ-साथ सीधे छात्र प्रोजेक्ट्स जोड़ने और प्रबंधित करने के टूल्स भी मौजूद हैं!
                    </p>
                  </div>

                  <div className="flex gap-2.5 items-start">
                    <span className="text-cyan-400 font-bold shrink-0">C.</span>
                    <p className="text-gray-300 leading-relaxed">
                      <strong>📜 प्रगति रिपोर्ट (Print PDF):</strong> रिपोर्ट कार्ड पेज पर जाकर छात्र वर्ष भर के रिकॉर्ड्स, तिथियां और परिणाम देख सकते हैं। इसे आकर्षक प्रिंट-फ्रेंडली लेआउट और सरकारी विद्यालय प्रारूप में डाउनलोड किया जा सकता है।
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-white/[0.06] flex justify-end">
                <button
                  onClick={() => setShowUserManual(false)}
                  className="px-5 py-2 text-xs font-display font-semibold transition-all bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl active:scale-95 shadow-md cursor-pointer"
                >
                  🚀 ठीक है, समझ गया! (Start Exploration)
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🤖 Interactive Chatbot 'Cyber Mitra' - फ्लोटिंग साइबर मित्र */}
      <div className="fixed bottom-6 right-6 z-40 font-sans">
        
        {/* Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsChatbotOpen(!isChatbotOpen)}
          className="flex items-center gap-2 p-3.5 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 rounded-full text-white shadow-[0_8px_24px_rgba(249,115,22,0.4)] border border-orange-400/25 group relative overflow-hidden cursor-pointer"
        >
          <span className="absolute inset-0 rounded-full bg-orange-500/30 animate-pulse pointer-events-none"></span>
          {isChatbotOpen ? <X className="w-5 h-5 relative z-10" /> : <Bot className="w-5 h-5 relative z-10 animate-bounce" />}
          {!isChatbotOpen && (
            <span className="text-xs font-display font-bold pr-1 relative z-10 hidden sm:inline">
              चैटबॉट: साइबर मित्र
            </span>
          )}
        </motion.button>

        {/* Chat Window Popup Drawer */}
        <AnimatePresence>
          {isChatbotOpen && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="absolute bottom-16 right-0 w-[330px] sm:w-[380px] h-[500px] bg-[#0d0e15] border border-indigo-500/30 rounded-2xl shadow-[0_12px_36px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden text-left"
            >
              <div className="bg-indigo-950/40 p-4 border-b border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-full bg-indigo-500/10 text-indigo-400">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-display font-extrabold text-white uppercase tracking-wider">🤖 साइबर मित्र (Cyber Mitra Guide)</h4>
                    <span className="text-[8px] font-mono text-emerald-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                      <span>सुझाव केंद्र • हमेशा सुरक्षित</span>
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setIsChatbotOpen(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Chat Thread Area */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
                {chatbotMessages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl p-3 leading-relaxed relative ${
                        msg.sender === "user"
                          ? "bg-orange-600 text-white rounded-tr-none shadow"
                          : "bg-white/[0.03] border border-white/[0.06] text-gray-200 rounded-tl-none"
                      }`}
                    >
                      <p className="whitespace-pre-line font-sans">{msg.text}</p>
                      <span className="text-[7.5px] text-gray-500 block text-right mt-1 font-mono">
                        {msg.time}
                      </span>
                    </div>
                  </div>
                ))}

                {isBotTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white/[0.03] border border-white/[0.06] text-gray-400 rounded-2xl rounded-tl-none p-3 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-gray-505 rounded-full animate-bounce animate-none"></span>
                      <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                      <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                    </div>
                  </div>
                )}
              </div>

              {/* Interactive instant Clickable Questions List */}
              <div className="p-2 bg-black/40 border-t border-white/[0.04] space-y-1.5">
                <span className="block text-[8px] font-mono text-gray-505 uppercase tracking-widest pl-1">
                  त्वरित प्रश्न (Click to ask Cyber Mitra):
                </span>
                <div className="flex gap-1.5 overflow-x-auto pb-1 pl-1 scrollbar-thin">
                  {[
                    "साइबर सुरक्षा के 3 नियम क्या हैं?",
                    "यूट्यूब/ड्राइव एम्बेड का उपयोग कैसे करें?",
                    "बबल सॉर्ट (Bubble Sort) क्या होता है?",
                    "लॉजिक गेट्स (Logic Gates) का क्या अर्थ है?",
                    "फिशिंग अटैक (Phishing Attack) क्या है?"
                  ].map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleSendMessage(q)}
                      className="px-2 py-1 text-[9px] font-display bg-white/[0.03] hover:bg-orange-500/10 text-gray-300 hover:text-orange-300 border border-white/[0.06] hover:border-orange-500/40 rounded-full whitespace-nowrap transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Word Text Input bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(chatInput);
                }}
                className="p-3 bg-black/90 border-t border-white/[0.06] flex gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="सवाल हिन्दी या English में पूछें..."
                  className="flex-1 bg-white/[0.02] border border-white/[0.08] focus:border-orange-500 outline-none rounded-xl px-3 py-1.5 text-xs text-gray-300 font-sans"
                />
                <button
                  type="submit"
                  className="p-2 bg-orange-600 hover:bg-orange-700 rounded-xl text-white transition-colors active:scale-95 shadow-md flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
