/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { usePortfolio } from "../PortfolioContext";
import { 
  Download, Edit3, BookOpen, Clock, Users, Award, 
  ShieldCheck, Printer, RefreshCw, Layers, Check, CheckSquare, 
  School, Calendar, MapPin, User, FileText, ChevronRight, HelpCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

// Helper functions to parse and convert modern CSS color functions (like oklab, oklch) to RGBA
// because html2canvas otherwise crashes with "Attempting to parse an unsupported color function 'oklab'"

function parseOklab(str: string) {
  const numbers = str.match(/[-+]?[\d.]+%?/g);
  if (!numbers || numbers.length < 3) return null;
  
  let L = parseFloat(numbers[0]);
  if (numbers[0].endsWith('%')) L /= 100;
  
  let a = parseFloat(numbers[1]);
  if (numbers[1].endsWith('%')) a /= 100;
  
  let b = parseFloat(numbers[2]);
  if (numbers[2].endsWith('%')) b /= 100;
  
  let alpha = 1.0;
  if (numbers.length >= 4) {
    alpha = parseFloat(numbers[3]);
    if (numbers[3].endsWith('%')) alpha /= 100;
  }
  
  return { L, a, b, alpha };
}

function parseOklch(str: string) {
  const numbers = str.match(/[-+]?[\d.]+%?/g);
  if (!numbers || numbers.length < 3) return null;
  
  let L = parseFloat(numbers[0]);
  if (numbers[0].endsWith('%')) L /= 100;
  
  let C = parseFloat(numbers[1]);
  if (numbers[1].endsWith('%')) C /= 100;
  
  const hMatches = str.match(/[-+]?[\d.]+(deg|rad|grad|turn)?/g);
  const hToken = hMatches && hMatches[2] ? hMatches[2] : numbers[2];
  let h = parseFloat(hToken);
  
  if (hToken && hToken.includes('rad')) {
    h = h * (180 / Math.PI);
  } else if (hToken && hToken.includes('turn')) {
    h = h * 360;
  }
  
  let alpha = 1.0;
  if (numbers.length >= 4) {
    alpha = parseFloat(numbers[3]);
    if (numbers[3].endsWith('%')) alpha /= 100;
  }
  
  return { L, C, h, alpha };
}

function oklabToRgba(L: number, a: number, b: number, alpha: number): string {
  const l = L + 0.3963377774 * a + 0.2158037573 * b;
  const m = L - 0.1055613458 * a - 0.0638541728 * b;
  const s = L - 0.0894841775 * a - 1.2914855480 * b;
  
  const l_cube = l * l * l;
  const m_cube = m * m * m;
  const s_cube = s * s * s;
  
  const r_lin = 4.0767416621 * l_cube - 3.3077115913 * m_cube + 0.2309699292 * s_cube;
  const g_lin = -1.2684380046 * l_cube + 2.6097574011 * m_cube - 0.3413193965 * s_cube;
  const b_lin = -0.0041960863 * l_cube - 0.7034186147 * m_cube + 1.7076147010 * s_cube;
  
  const gamma = (c: number) => {
    if (c <= 0.0031308) {
      return 12.92 * c;
    } else {
      return 1.055 * Math.pow(c, 1.0 / 2.4) - 0.055;
    }
  };
  
  const r = Math.round(Math.max(0, Math.min(1, gamma(r_lin))) * 255);
  const g = Math.round(Math.max(0, Math.min(1, gamma(g_lin))) * 255);
  const blueVal = Math.round(Math.max(0, Math.min(1, gamma(b_lin))) * 255);
  
  return `rgba(${r}, ${g}, ${blueVal}, ${alpha})`;
}

const convertModernColorInString = (val: string): string => {
  if (typeof val !== "string") return val;
  let updated = val;
  
  const oklabRegex = /oklab\([^)]+\)/g;
  updated = updated.replace(oklabRegex, (match) => {
    const parsed = parseOklab(match);
    if (parsed) {
      return oklabToRgba(parsed.L, parsed.a, parsed.b, parsed.alpha);
    }
    return 'rgba(255, 255, 255, 1)';
  });

  const oklchRegex = /oklch\([^)]+\)/g;
  updated = updated.replace(oklchRegex, (match) => {
    const parsed = parseOklch(match);
    if (parsed) {
      const rad = parsed.h * (Math.PI / 180);
      const a = parsed.C * Math.cos(rad);
      const b = parsed.C * Math.sin(rad);
      return oklabToRgba(parsed.L, a, b, parsed.alpha);
    }
    return 'rgba(255, 255, 255, 1)';
  });

  return updated;
};

// Structure definition for each Block Session row
interface LabSessionDetail {
  blockId: string;
  blockTitle: string;
  expertName: string;
  expertIntro: string;
  classDates: string;
  studentsCount: number;
  topicsCovered: string;
  learningOutcomes: string;
}

// Default Bilingual Report Dataset
const DEFAULT_REPORT_DETAILS: LabSessionDetail[] = [
  {
    blockId: "content",
    blockTitle: "Digital Content Creators (डिजिटल कंटेंट क्रिएटर्स - ब्लॉक ०१)",
    expertName: "प्रो. अनिल शर्मा (Prof. Anil Sharma)",
    expertIntro: "मीडिया प्रोडक्शन विशेषज्ञ और पूर्व आईआईटी छात्र, स्वतंत्र डिजिटल स्टोरीटेलिंग में १५ वर्षों का अनुभव।",
    classDates: "प्रत्येक सोमवार और मंगलवार (दोपहर ०२:०० - ०३:३० बजे)",
    studentsCount: 45,
    topicsCovered: "वीडियो संपादन (Shorts & Reels), क्रोमा कीईंग, ऑडियो इक्वेलाइज़ेशन, यू-ट्यूब और गूगल ड्राइव ऑटो-मीडिया कनवर्टर तकनीकी संरचना का प्रयोग।",
    learningOutcomes: "छात्रों को बिना कॉपीराइट जटिलताओं के सुरक्षित डिजिटल एसेट्स सर्जित करने, मल्टी-मीडिया टूल्स तथा नैतिक डिजिटल स्टोरी टेलिंग का संपूर्ण ज्ञान मिला।"
  },
  {
    blockId: "cyber",
    blockTitle: "Cyber Sentinels (साइबर प्रहरी - ब्लॉक ०२)",
    expertName: "डॉ. श्रेया राव (Dr. Shreya Rao)",
    expertIntro: "वरिष्ठ साइबर सुरक्षा सलाहकार एवं प्रमाणित एथिकल हैकर, राष्ट्रीय सूचना सुरक्षा ब्यूरो की सह-सलाहकार।",
    classDates: "प्रत्येक बुधवार (दोपहर ०१:३० - ०३:०० बजे)",
    studentsCount: 38,
    topicsCovered: "संदिग्ध फिशिंग सिमुलेशन टूल्स का मूल्यांकन, जटिल १२-अक्षरीय पासवर्ड मापदंड जांच, एथिकल सीज़र एवं विगेनियर सिफर डिकोडिंग।",
    learningOutcomes: "विद्यार्थियों के भीतर संदेहास्पद लिंक्स व फ्रॉड ईमेल हेडर को पहचानने तथा विद्यालय लैब में साइबर सुरक्षा अभ्यास बनाए रखने की शक्ति जागृत हुई।"
  },
  {
    blockId: "data",
    blockTitle: "Data Miners (डेटा माइनर्स - ब्लॉक ०३)",
    expertName: "श्री तन्मय सेन (Mr. Tanmay Sen)",
    expertIntro: "वरिष्ठ डेटा प्रबंधक और गवर्नमेंट टेक लीड, पूर्व राष्ट्रीय सांख्यिकी विश्लेषण विश्लेषक।",
    classDates: "प्रत्येक शुक्रवार (दोपहर ०२:४५ - ०४:१५ बजे)",
    studentsCount: 42,
    topicsCovered: "उन्नत गूगल शीट्स ऑटोमेशन, पिवट डेटा सॉर्टिंग, बबल व सिलेक्शन सॉर्ट सिमुलेशन चक्र विश्लेषण, रिलेशनल डेटाबेस पर बेसिक SQL क्वेरीज़।",
    learningOutcomes: "कच्चे डेटा से छात्र उपस्थिति आंकड़ों में से डुप्लिकेट्स हटाना, क्रमबद्धता मैपिंग तथा तार्किक विश्लेषण द्वारा सूचना खोजना सीखे।"
  },
  {
    blockId: "hardware",
    blockTitle: "Hardware Hackers (हार्डवेयर हैकर्स - ब्लॉक ०४)",
    expertName: "इं. राजेश गोखले (Er. Rajesh Gokhale)",
    expertIntro: "आईओटी आर्किटेक्ट एवं एमबेडेड सिस्टम्स डेवलपर, विनिर्माण क्षेत्र में १० वर्षों का सर्किट डिजाइन अनुभव।",
    classDates: "प्रत्येक गुरुवार (दोपहर ०२:०० - ०३:३० बजे)",
    studentsCount: 35,
    topicsCovered: "अरुडिनो एवं ESP32 फर्मवेयर लोडिंग, गैस व तापमान सेंसरों का अंशांकन, क्लासरूम क्लाइमेट सुरक्षा नियंत्रण अलार्म सर्किट डिप्लॉयमेंट।",
    learningOutcomes: "छात्र भौतिक सर्किट वायरिंग, सोल्डरिंग नियमों तथा माइक्रोकंट्रोलर्स को बेसिक सी++ एल्गोरिदम आधारित कमांड देने में व्यावहारिक रूप से सक्षम हुए।"
  },
  {
    blockId: "logic",
    blockTitle: "Logic Architects (लॉजिक आर्किटेक्ट्स - ब्लॉक ०५)",
    expertName: "प्रोफेसर मीरा नायर (Prof. Meera Nair)",
    expertIntro: "कृत्रिम बुद्धिमत्ता (AI) वैज्ञानिक एवं वरिष्ठ न्यूरल नेटवर्क प्राध्यापिका, राष्ट्रीय सूचना प्रौद्योगिकी संस्थान।",
    classDates: "प्रत्येक शनिवार (दोपहर ०१:०० - ०२:३० बजे)",
    studentsCount: 30,
    topicsCovered: "पायथन कोडिंग बेसिक स्ट्रक्चर, ट्रुथ टेबल मैपिंग (AND, OR, NOT सिमुलेटर सर्किट), गूगल जेमिनी एआई प्रॉम्प्ट ट्यूनिंग सर्वोत्तम प्रणालियां।",
    learningOutcomes: "जटिल बाइनरी निर्णयों को तार्किक गेट्स द्वारा भौतिक रूप से सिद्ध करना तथा कंप्यूटर एल्गोरिदम के मूल सिद्धांतों के हल ढूंढने की दक्षता।"
  }
];

export default function ReportCard() {
  const { blocks } = usePortfolio();

  // General Vidyalaya Metadata State
  const [schoolName, setSchoolName] = useState(() => {
    return localStorage.getItem("pmshri_rc_school") || "पीएम श्री केंद्रीय विद्यालय उच्चतर माध्यमिक शाला, डिजिटल क्लब हब";
  });
  const [schoolEnglish, setSchoolEnglish] = useState(() => {
    return localStorage.getItem("pmshri_rc_school_en") || "PM SHRI Central Government Higher Secondary Model School, Cyber Hub";
  });
  const [reportDate, setReportDate] = useState(() => {
    return localStorage.getItem("pmshri_rc_date") || "31 May 2026";
  });
  const [district, setDistrict] = useState(() => {
    return localStorage.getItem("pmshri_rc_district") || "इन्दौर, मध्य प्रदेश (Indore, M.P.)";
  });
  const [reportNo, setReportNo] = useState(() => {
    return localStorage.getItem("pmshri_rc_no") || "PM-SHRI/CYBER/2026/089";
  });
  const [principalName, setPrincipalName] = useState(() => {
    return localStorage.getItem("pmshri_rc_principal") || "डॉ. रवींद्र नाथ चतुर्वेदी (Dr. R.N. Chaturvedi)";
  });
  const [coordinatorName, setCoordinatorName] = useState(() => {
    return localStorage.getItem("pmshri_rc_coordinator") || "श्रीमती आभा वाजपेयी (Mrs. Abha Vajpayee)";
  });

  // Lab rows state
  const [sessionsData, setSessionsData] = useState<LabSessionDetail[]>(() => {
    const saved = localStorage.getItem("pmshri_rc_sessions");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_REPORT_DETAILS;
      }
    }
    return DEFAULT_REPORT_DETAILS;
  });

  // Edit Mode Flag
  const [isEditMode, setIsEditMode] = useState(false);
  const [successToast, setSuccessToast] = useState("");
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // Sync state to local storage on change
  useEffect(() => {
    localStorage.setItem("pmshri_rc_school", schoolName);
  }, [schoolName]);

  useEffect(() => {
    localStorage.setItem("pmshri_rc_school_en", schoolEnglish);
  }, [schoolEnglish]);

  useEffect(() => {
    localStorage.setItem("pmshri_rc_date", reportDate);
  }, [reportDate]);

  useEffect(() => {
    localStorage.setItem("pmshri_rc_district", district);
  }, [district]);

  useEffect(() => {
    localStorage.setItem("pmshri_rc_no", reportNo);
  }, [reportNo]);

  useEffect(() => {
    localStorage.setItem("pmshri_rc_principal", principalName);
  }, [principalName]);

  useEffect(() => {
    localStorage.setItem("pmshri_rc_coordinator", coordinatorName);
  }, [coordinatorName]);

  useEffect(() => {
    localStorage.setItem("pmshri_rc_sessions", JSON.stringify(sessionsData));
  }, [sessionsData]);

  // Synchronize component titles dynamically with Context blocks if context blocks have been modified in admin panel!
  useEffect(() => {
    setSessionsData((prev) => {
      return prev.map((sess) => {
        const correspondingBlock = blocks.find((b) => b.id === sess.blockId);
        if (correspondingBlock) {
          // If title was edited in admin panel, merge it
          return {
            ...sess,
            blockTitle: correspondingBlock.title
          };
        }
        return sess;
      });
    });
  }, [blocks]);

  // Handle Input Changes for lab rows
  const handleRowChange = (index: number, key: keyof LabSessionDetail, value: any) => {
    const updated = [...sessionsData];
    updated[index] = {
      ...updated[index],
      [key]: value
    };
    setSessionsData(updated);
  };

  // Reset to default
  const handleReset = () => {
    if (window.confirm("क्या आप इस रिपोर्ट कार्ड के विवरण को प्रारंभिक डिफ़ॉल्ट पर रीसेट करना चाहते हैं?")) {
      setSchoolName("पीएम श्री केंद्रीय विद्यालय उच्चतर माध्यमिक शाला, डिजिटल क्लब हब");
      setSchoolEnglish("PM SHRI Central Government Higher Secondary Model School, Cyber Hub");
      setReportDate("31 May 2026");
      setDistrict("इन्दौर, मध्य प्रदेश (Indore, M.P.)");
      setReportNo("PM-SHRI/CYBER/2026/089");
      setPrincipalName("डॉ. रवींद्र नाथ चतुर्वेदी (Dr. R.N. Chaturvedi)");
      setCoordinatorName("श्रीमती आभा वाजपेयी (Mrs. Abha Vajpayee)");
      setSessionsData(DEFAULT_REPORT_DETAILS);
      showToast("सभी विवरणी रीसेट कर दी गई हैं!");
    }
  };

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(""), 3500);
  };

  const triggerDownloadPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    showToast("PDF विलेख संकलित किया जा रहा है... (Generating PDF document...)");
    
    // Safety check - if edit mode was active, temporarily turn it off to render crisp content texts instead of active controls
    const wasEditing = isEditMode;
    if (wasEditing) {
      setIsEditMode(false);
    }

    // Yield control to the React renderer to make sure DOM updates are committed prior overlay capture
    setTimeout(async () => {
      let clonedElement: HTMLElement | null = null;
      const originalGetComputedStyle = window.getComputedStyle;
      try {
        const originalElement = document.getElementById("report-card-capture-area");
        if (!originalElement) {
          throw new Error("Report card component wrapper is missing");
        }

        // Clone the element to apply clean printable PDF styling
        clonedElement = originalElement.cloneNode(true) as HTMLElement;
        
        // Setup hidden positioning
        clonedElement.style.position = "absolute";
        clonedElement.style.left = "-9999px";
        clonedElement.style.top = "0";
        clonedElement.style.width = "1040px"; // Fixed width so pdf rendering looks consistent everywhere
        clonedElement.className += " pdf-render";
        
        // Remove interactive edit inputs from the clone to prevent showing raw input boxes in PDF if any
        const InputsAndButtons = clonedElement.querySelectorAll("input, textarea, button, select, .no-print");
        InputsAndButtons.forEach((el) => {
          el.remove();
        });

        document.body.appendChild(clonedElement);

        // Intercept computed styles to replace modern colors with legacy RGBA/RGB during capture
        window.getComputedStyle = function (element, pseudoElt) {
          const style = originalGetComputedStyle(element, pseudoElt);
          return new Proxy(style, {
            get(target, property) {
              const value = Reflect.get(target, property);
              if (typeof value === "string") {
                if (value.includes("oklab") || value.includes("oklch")) {
                  return convertModernColorInString(value);
                }
                return value;
              }
              if (typeof value === "function") {
                if (property === "getPropertyValue") {
                  return function (prop: string) {
                    const val = target.getPropertyValue(prop);
                    if (typeof val === "string" && (val.includes("oklab") || val.includes("oklch"))) {
                      return convertModernColorInString(val);
                    }
                    return val;
                  };
                }
                return value.bind(target);
              }
              return value;
            }
          });
        };

        const canvas = await html2canvas(clonedElement, {
          scale: 2, // High resolution crisp density
          useCORS: true,
          logging: false,
          scrollY: 0,
          scrollX: 0,
          backgroundColor: "#ffffff"
        });

        const imgData = canvas.toDataURL("image/png");
        
        // Calculate page proportions
        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "mm",
          format: "a4"
        });

        const imgWidth = 210; // A4 size width in mm
        const pageHeight = 295; // A4 size height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 0;

        // Add first page
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight, undefined, "FAST");
        heightLeft -= pageHeight;

        // If it spills over a single page, generate supplementary pages automatically
        while (heightLeft >= 0) {
          position = heightLeft - imgHeight;
          pdf.addPage();
          pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight, undefined, "FAST");
          heightLeft -= pageHeight;
        }

        // Generate customized nice file name with date & school name segment
        const safeSchoolName = schoolName
          .replace(/[^A-Za-z0-9\u0900-\u097F]/g, "_")
          .substring(0, 15);
        const fileName = `PM_SHRI_ReportCard_${safeSchoolName || "Vidyalaya"}_${reportDate.replace(/\s+/g, "_")}.pdf`;

        pdf.save(fileName);
        showToast("✓ PDF सफलतापूर्वक डाउनलोड हो गया है! (PDF successfully downloaded!)");
      } catch (err: any) {
        console.error("PDF download failed:", err);
        showToast("⚠️ त्रुटि: पीडीएफ सहेजने में विफलता! (Print option fallback holds.)");
        // Fallback to native printing if library fails
        window.print();
      } finally {
        // Restore original getComputedStyle
        window.getComputedStyle = originalGetComputedStyle;
        if (clonedElement && clonedElement.parentNode) {
          clonedElement.parentNode.removeChild(clonedElement);
        }
        // Restore Edit mode state if it was active
        if (wasEditing) {
          setIsEditMode(true);
        }
        setIsGeneratingPdf(false);
      }
    }, 450); // Sufficient time for state update context shift
  };

  const totalParticipationCount = sessionsData.reduce((sum, d) => sum + Number(d.studentsCount), 0);

  return (
    <section id="section-report-card" className="max-w-6xl mx-auto px-4 py-12 font-sans relative">
      {/* Dynamic Printing Stylesheet Injection inside component */}
      <style>{`
        @media print {
          /* Hide entire web elements */
          body {
            background-color: #ffffff !important;
            color: #000000 !important;
            font-size: 11.5px !important;
          }
          nav, header, footer, #section-content, .fixed, .no-print, button, input, select, textarea, .admin-controls, .floating-chatbot {
            display: none !important;
          }
          #section-report-card {
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
          }
          .print-card-paper {
            background: #ffffff !important;
            color: #000000 !important;
            border: 2px solid #000000 !important;
            box-shadow: none !important;
            padding: 24px !important;
            border-radius: 0px !important;
          }
          .print-border {
            border: 1px solid #111111 !important;
          }
          .text-white {
            color: #000000 !important;
          }
          .text-gray-100 {
            color: #0b0c10 !important;
          }
          .text-gray-300 {
            color: #11141d !important;
          }
          .text-gray-400 {
            color: #272a37 !important;
          }
          .text-indigo-400, .text-indigo-600 {
            color: #111111 !important;
          }
          .bg-[#0d0e15], .bg-[#07080c], .bg-black/40 {
            background: #ffffff !important;
          }
          .p-5, .p-6, .p-8 {
            padding: 12px !important;
          }
          table {
            border-collapse: collapse !important;
            width: 100% !important;
          }
          th, td {
            border: 1px solid #333333 !important;
            padding: 8px !important;
            color: #000000 !important;
            background: #ffffff !important;
          }
          thead {
            display: table-header-group !important;
          }
          tr {
            page-break-inside: avoid !important;
          }
          .badge-print {
            border: 1px solid #000000 !important;
            background: transparent !important;
            color: #000000 !important;
            padding: 1px 4px !important;
          }
        }

        /* Direct PDF Generator rendering helper styles */
        .pdf-render {
          background-color: #ffffff !important;
          color: #000000 !important;
          font-family: system-ui, -apple-system, sans-serif !important;
          padding: 40px !important;
          border-radius: 0px !important;
          box-shadow: none !important;
          width: 1040px !important;
          margin: 0 !important;
          display: block !important;
        }
        .pdf-render .text-white {
          color: #000000 !important;
        }
        .pdf-render .text-gray-100 {
          color: #0b0c10 !important;
        }
        .pdf-render .text-gray-200 {
          color: #11141d !important;
        }
        .pdf-render .text-gray-300 {
          color: #1a1e2d !important;
        }
        .pdf-render .text-gray-400 {
          color: #272a37 !important;
        }
        .pdf-render .text-gray-500 {
          color: #4b5563 !important;
        }
        .pdf-render .text-indigo-400, .pdf-render .text-indigo-600, .pdf-render .text-indigo-300 {
          color: #1e3a8a !important; /* Rich deep professional royal blue for government stamp look */
        }
        .pdf-render .border-indigo-500\/30, .pdf-render .border-indigo-500\/20 {
          border-color: #3b82f6 !important;
        }
        .pdf-render .bg-[#0b0c10]\/40 {
          background-color: #ffffff !important;
        }
        .pdf-render .bg-[#0d0e15], .pdf-render .bg-[#07080c], .pdf-render .bg-black/40 {
          background-color: #ffffff !important;
        }
        .pdf-render .bg-white\/\[0\.02\], .pdf-render .bg-white\/\[0\.01\] {
          background-color: #fafafa !important;
          border-color: #e5e7eb !important;
        }
        .pdf-render .border-white\/\[0\.04\], .pdf-render .border-white\/\[0\.05\], .pdf-render .border-white\/\[0\.08\], .pdf-render .border-white\/\[0\.1\], .pdf-render .border-white\/\[0\.06\] {
          border-color: #cbd5e1 !important;
        }
        .pdf-render .bg-indigo-500\/15, .pdf-render .bg-indigo-500\/10, .pdf-render .bg-indigo-500\/5 {
          background-color: #eff6ff !important;
          border-color: #bfdbfe !important;
        }
        .pdf-render .bg-emerald-500\/5, .pdf-render .bg-emerald-500\/10 {
          background-color: #f0fdf4 !important;
          border-color: #bbf7d0 !important;
        }
        .pdf-render .text-emerald-400, .pdf-render .text-emerald-300 {
          color: #15803d !important;
        }
        .pdf-render .bg-indigo-950\/50, .pdf-render .bg-indigo-950\/40 {
          background-color: #f1f5f9 !important;
        }
        .pdf-render .text-indigo-200 {
          color: #1e293b !important;
        }
        .pdf-render th {
          background-color: #f1f5f9 !important;
          color: #0f172a !important;
          border: 1px solid #94a3b8 !important;
        }
        .pdf-render td {
          border: 1px solid #cbd5e1 !important;
          color: #1e293b !important;
          background-color: #ffffff !important;
        }
        .pdf-render .divide-white\/\[0\.04\] {
          border-color: #cbd5e1 !important;
        }
        .pdf-render .badge-print {
          border: 1px solid #475569 !important;
          background: #f1f5f9 !important;
          color: #0f172a !important;
        }
        .pdf-render .print-border {
          border: 1px solid #94a3b8 !important;
          background-color: #fcfcfc !important;
        }
        .pdf-render input, .pdf-render textarea, .pdf-render button, .pdf-render select {
          display: none !important;
        }
      `}</style>

      {/* Intro section (Web Only) */}
      <div className="no-print mb-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 font-mono text-[10px] uppercase border border-indigo-500/20 mb-2">
              <Award className="w-3.5 h-3.5" />
              <span>PM SHRI Govt. Quality Assurance Report</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-display font-extrabold text-white tracking-tight uppercase">
              📜 प्रगति रिपोर्ट कार्ड (Lab progressive report card)
            </h3>
            <p className="text-gray-400 text-xs mt-1 max-w-2xl">
              विद्यालय प्रमुख व जिला मॉनिटरिंग अधिकारियों हेतु डिजिटल क्लब तथा विषय विशेष विशेषज्ञों द्वारा आयोजित की गई कक्षाओं का सटीक विवरण दर्ज करने, बच्चों के सहभागिता आंकड़ों को अंकित करने और त्वरित प्रिंट-रेडी सरकारी फॉर्मेट में PDF डाउनलोड करने का संवर्धित मंच।
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            {/* Interactive Edit Toggle Button */}
            <button
              onClick={() => {
                setIsEditMode(!isEditMode);
                showToast(isEditMode ? "सम्पादन मोड बंद किया गया!" : "सम्पादन मोड चालू! अब आप सभी आँकड़े बदल सकते हैं।");
              }}
              className={`px-4 py-2 text-xs font-display font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5 cursor-pointer border ${
                isEditMode 
                  ? "bg-amber-600 border-amber-500 hover:bg-amber-700 text-white" 
                  : "bg-white/[0.04] border-white/[0.08] hover:border-indigo-400/30 hover:bg-indigo-500/10 text-indigo-300"
              }`}
            >
              <Edit3 className="w-4 h-4" />
              <span>{isEditMode ? "🔒 संपादन संपन्न करें" : "✍️ रिपोर्ट डेटा संपादित करें"}</span>
            </button>

            {/* Print/Save PDF Trigger */}
            <button
              onClick={triggerDownloadPdf}
              disabled={isGeneratingPdf}
              className={`px-4 py-2 font-display text-xs font-bold text-white rounded-xl transition-all shadow-md active:scale-95 flex items-center gap-1.5 cursor-pointer ${
                isGeneratingPdf
                  ? "bg-indigo-800/80 text-indigo-300 pointer-events-none cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-500/20"
              }`}
            >
              {isGeneratingPdf ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>संकलन हो रहा है...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>📄 पीडीएफ डाउनलोड करें</span>
                </>
              )}
            </button>

            {/* Reset to defaults */}
            <button
              onClick={handleReset}
              className="p-2 bg-white/[0.02] border border-white/[0.05] hover:border-red-500/30 hover:bg-red-500/10 text-gray-400 hover:text-red-300 rounded-xl transition-all cursor-pointer"
              title="पुनः रीसेट करें"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dynamic Success Toast */}
        <AnimatePresence>
          {successToast && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-3 bg-indigo-950/50 border border-indigo-400/30 rounded-xl flex items-center gap-2.5 text-xs text-indigo-200"
            >
              <CheckSquare className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
              <span>{successToast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* REPORT CARD COMPONENT WRAPPER */}
      <div id="report-card-capture-area" className="print-card-paper bg-[#0b0c10]/40 border border-indigo-500/20 rounded-2xl p-6 md:p-8 lg:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.4)] backdrop-blur-sm relative overflow-hidden">
        {/* Top subtle structural badge background decorative effect for paper watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-3 pointer-events-none z-0">
          <School className="w-[300px] h-[300px] text-indigo-400" />
        </div>

        <div className="relative z-10 space-y-8">
          
          {/* 1. STATE HEAD SEAL & COLLEGE NAME HEADER BANNER */}
          <div className="text-center space-y-2 border-b-2 border-indigo-500/30 pb-6 relative">
            <div className="flex justify-center mb-1 animate-pulse">
              <div className="w-12 h-12 rounded-full border-2 border-indigo-500/40 p-2 flex items-center justify-center bg-indigo-950/40 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                <School className="w-8 h-8 text-indigo-400" />
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] md:text-xs font-mono text-indigo-400 tracking-widest font-black uppercase">// PM-SHRI SCHOOLS FOR RISING INDIA //</span>
              
              {/* Bilingual School Name */}
              {isEditMode ? (
                <div className="space-y-2 max-w-xl mx-auto py-2 no-print bg-black/40 p-3 rounded-lg border border-white/[0.04]">
                  <label className="block text-[10px] text-gray-400 uppercase font-mono text-left">विद्यालय का नाम (हिंदी में):</label>
                  <input
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    className="w-full bg-[#11141d] border border-white/[0.08] rounded px-2.5 py-1.5 text-xs text-white"
                  />
                  <label className="block text-[10px] text-gray-400 uppercase font-mono text-left">School Name (In English):</label>
                  <input
                    type="text"
                    value={schoolEnglish}
                    onChange={(e) => setSchoolEnglish(e.target.value)}
                    className="w-full bg-[#11141d] border border-white/[0.08] rounded px-2.5 py-1.5 text-xs text-white"
                  />
                </div>
              ) : (
                <div className="space-y-0.5">
                  <h2 className="text-lg md:text-2xl font-display font-extrabold text-white uppercase tracking-tight">
                    {schoolName}
                  </h2>
                  <h4 className="text-[11px] md:text-sm font-sans font-medium text-gray-400 italic">
                    {schoolEnglish}
                  </h4>
                </div>
              )}
            </div>

            {/* Document Title Panel */}
            <div className="pt-2">
              <div className="inline-block bg-indigo-500/15 border border-indigo-500/30 px-4 py-1.5 rounded-full">
                <span className="text-[11px] md:text-xs font-display font-bold text-indigo-300 uppercase tracking-widest">
                  🏫 वार्षिक डिजिटल क्लब प्रगति रिपोर्ट कार्ड • Progressive Annual Report Card
                </span>
              </div>
            </div>
          </div>

          {/* 2. PRIMARY INFORMATION KEY GRID BLOCK */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-white/[0.02] border border-white/[0.04] rounded-xl text-xs font-sans print-border">
            
            {/* Column 1: Report Serial No */}
            <div className="space-y-1">
              <span className="block text-[10px] font-mono text-gray-500 uppercase tracking-wide">रिपोर्ट क्रमांक # / Ref Code:</span>
              {isEditMode ? (
                <input
                  type="text"
                  value={reportNo}
                  onChange={(e) => setReportNo(e.target.value)}
                  className="w-full bg-[#11141d] border border-indigo-500/40 rounded px-2 py-1 text-xs text-white font-mono"
                />
              ) : (
                <span className="font-mono text-gray-200 font-bold">{reportNo}</span>
              )}
            </div>

            {/* Column 2: Date */}
            <div className="space-y-1">
              <span className="block text-[10px] font-mono text-gray-500 uppercase tracking-wide">सत्र तिथि / Session Report Date:</span>
              {isEditMode ? (
                <input
                  type="text"
                  value={reportDate}
                  onChange={(e) => setReportDate(e.target.value)}
                  className="w-full bg-[#11141d] border border-indigo-500/40 rounded px-2 py-1 text-xs text-white"
                />
              ) : (
                <span className="font-sans text-gray-200 font-bold flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  {reportDate}
                </span>
              )}
            </div>

            {/* Column 3: Block Locations */}
            <div className="space-y-1">
              <span className="block text-[10px] font-mono text-gray-500 uppercase tracking-wide">क्षेत्र एंव जिला / District-State:</span>
              {isEditMode ? (
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full bg-[#11141d] border border-indigo-500/40 rounded px-2 py-1 text-xs text-white"
                />
              ) : (
                <span className="font-sans text-gray-200 font-bold flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                  {district}
                </span>
              )}
            </div>

            {/* Column 4: Gross Participation Summary */}
            <div className="space-y-1">
              <span className="block text-[10px] font-mono text-gray-500 uppercase tracking-wide">कुल पंजीकृत सक्रिय छात्र / Total Participation:</span>
              <span className="font-mono text-emerald-400 font-black text-sm flex items-center gap-1 underline decoration-indigo-500/45">
                <Users className="w-4 h-4 text-emerald-400" />
                {totalParticipationCount} बाल वैज्ञानिक (Students Enrolled)
              </span>
            </div>
          </div>

          {/* 3. EXPERT-ACTIVITIES COMPREHENSIVE SHEET TABLE */}
          <div className="overflow-x-auto rounded-xl border border-white/[0.05] print-border">
            <table className="w-full text-xs font-sans text-left border-collapse">
              <thead>
                <tr className="bg-indigo-950/50 text-indigo-200 uppercase tracking-wider text-[10px] font-mono select-none border-b border-white/[0.06]">
                  <th className="p-3 w-[25%] font-bold">प्रयोगशाला अनुभाग / Lab Block Name</th>
                  <th className="p-3 w-[20%] font-bold">विषय विशेषज्ञ / Visiting Expert Details</th>
                  <th className="p-3 w-[12%] text-center font-bold">समय / Dates & Schedule</th>
                  <th className="p-3 w-[8%] text-center font-bold">संख्या / Participants</th>
                  <th className="p-3 w-[35%] font-bold">कराया गया कार्य एंव लर्निंग आउटकम / Topics & Outcomes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {sessionsData.map((session, idx) => (
                  <tr key={session.blockId} className="hover:bg-white/[0.01] transition-colors relative">
                    
                    {/* Lab Block Title */}
                    <td className="p-3 align-top font-sans">
                      <div className="space-y-1">
                        <span className="text-[10px] text-indigo-400 font-mono tracking-widest uppercase block">// BLOCK {idx + 1}</span>
                        <div className="font-bold text-gray-100 flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-indigo-400" />
                          <span>{session.blockTitle}</span>
                        </div>
                      </div>
                    </td>

                    {/* Expert detailed info */}
                    <td className="p-3 align-top">
                      {isEditMode ? (
                        <div className="space-y-2 no-print bg-black/40 p-2 rounded">
                          <input
                            type="text"
                            value={session.expertName}
                            onChange={(e) => handleRowChange(idx, "expertName", e.target.value)}
                            placeholder="Expert Name"
                            className="w-full bg-[#11141d] border border-white/[0.1] px-1.5 py-1 text-[11px] rounded text-white font-bold"
                          />
                          <textarea
                            value={session.expertIntro}
                            onChange={(e) => handleRowChange(idx, "expertIntro", e.target.value)}
                            placeholder="Expert Bio / Profile"
                            rows={2}
                            className="w-full bg-[#11141d] border border-white/[0.1] p-1 text-[10px] rounded text-gray-200"
                          />
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <div className="font-bold text-indigo-300 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                            <span>{session.expertName}</span>
                          </div>
                          <p className="text-[11px] text-gray-400 leading-normal">{session.expertIntro}</p>
                        </div>
                      )}
                    </td>

                    {/* Dates / class schedule */}
                    <td className="p-3 align-top text-center">
                      {isEditMode ? (
                        <input
                          type="text"
                          value={session.classDates}
                          onChange={(e) => handleRowChange(idx, "classDates", e.target.value)}
                          className="w-full bg-[#11141d] border border-indigo-500/40 rounded px-1.5 py-1 text-[10px] text-center text-white"
                        />
                      ) : (
                        <div className="inline-flex flex-col items-center gap-1 font-sans text-gray-300">
                          <Clock className="w-3.5 h-3.5 text-indigo-400 mb-0.5 mx-auto" />
                          <span className="leading-snug text-center">{session.classDates}</span>
                        </div>
                      )}
                    </td>

                    {/* Participant Counts */}
                    <td className="p-3 align-top text-center">
                      {isEditMode ? (
                        <input
                          type="number"
                          value={session.studentsCount}
                          onChange={(e) => handleRowChange(idx, "studentsCount", Number(e.target.value))}
                          className="w-16 bg-[#11141d] border border-indigo-500/40 rounded px-1.5 py-1 text-xs text-center text-white font-mono"
                        />
                      ) : (
                        <span className="font-mono font-bold text-gray-200 bg-white/[0.04] px-2.5 py-1 rounded border border-white/[0.05] badge-print inline-block mt-1">
                          {session.studentsCount} बच्चे
                        </span>
                      )}
                    </td>

                    {/* Topics covered, taught, and learning outcomes summary */}
                    <td className="p-3 align-top whitespace-normal">
                      <div className="space-y-2">
                        {isEditMode ? (
                          <div className="space-y-2 no-print bg-black/40 p-2 rounded">
                            <label className="block text-[8px] font-mono text-gray-400 uppercase">१. करवाया गया पाठ्यक्रम (Taught curriculum):</label>
                            <textarea
                              value={session.topicsCovered}
                              onChange={(e) => handleRowChange(idx, "topicsCovered", e.target.value)}
                              rows={2}
                              className="w-full bg-[#11141d] border border-white/[0.1] p-1 text-[11px] rounded text-white"
                            />
                            <label className="block text-[8px] font-mono text-gray-400 uppercase">२. प्राप्त लर्निंग आउटकम्स (Learning Outcomes):</label>
                            <textarea
                              value={session.learningOutcomes}
                              onChange={(e) => handleRowChange(idx, "learningOutcomes", e.target.value)}
                              rows={2}
                              className="w-full bg-[#11141d] border border-white/[0.1] p-1 text-[11px] rounded text-white"
                            />
                          </div>
                        ) : (
                          <>
                            {/* What was Taught */}
                            <div className="text-gray-300">
                              <span className="text-[9px] font-mono font-bold text-indigo-400 block uppercase mb-0.5">■ क्या-क्या कराया गया:</span>
                              <p className="leading-relaxed font-sans">{session.topicsCovered}</p>
                            </div>
                            
                            {/* True Learning Outcomes */}
                            <div className="bg-emerald-500/5 hover:bg-emerald-500/10 border border-emerald-500/10 p-2 rounded-lg transition-all">
                              <span className="text-[9px] font-mono font-bold text-emerald-400 block uppercase mb-0.5">✓ लर्निंग आउटकम (Expected Outcomes):</span>
                              <p className="leading-relaxed font-sans text-emerald-300 font-medium italic">{session.learningOutcomes}</p>
                            </div>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 4. OFFICIAL SIGNOFF BOX STAMP FOR EXPORTS */}
          <div className="pt-12 border-t-2 border-indigo-500/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-xs text-gray-400 font-sans">
              
              {/* Coordinator signature block */}
              <div className="space-y-4 flex flex-col items-center justify-between">
                <div className="h-10 flex items-end">
                  <div className="font-mono text-[11px] italic text-indigo-500/80 tracking-widest uppercase border-b border-indigo-500/40 select-none pb-1 font-bold">// SIGN - COMPLETED //</div>
                </div>
                <div className="space-y-0.5 border-t border-white/[0.1] w-full pt-2">
                  {isEditMode ? (
                    <input
                      type="text"
                      value={coordinatorName}
                      onChange={(e) => setCoordinatorName(e.target.value)}
                      className="w-full bg-[#11141d] border border-indigo-500/40 rounded px-1.5 py-1 text-xs text-center text-white"
                    />
                  ) : (
                    <h5 className="font-bold text-gray-200">{coordinatorName}</h5>
                  )}
                  <p className="text-[9px] font-mono uppercase text-gray-500">क्लब समन्वयक / Lab Incharge Coordinator</p>
                </div>
              </div>

              {/* Verified Digital Seal stamp in center */}
              <div className="flex flex-col items-center justify-center p-3 relative bg-indigo-500/5 rounded-xl border border-indigo-500/10 max-w-xs mx-auto self-center select-none print-border">
                <div className="absolute top-2 right-2 opacity-20">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                </div>
                <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-widest block">✓ APPROVED SEAL</span>
                <span className="text-[10px] font-display font-extrabold text-white uppercase tracking-tighter mt-1">PM-SHRI DIGITAL HUBS</span>
                <span className="text-[8px] font-mono text-gray-500 mt-0.5">Vidyalaya No. 1 Govt. Accredited</span>
              </div>

              {/* Principal signature block */}
              <div className="space-y-4 flex flex-col items-center justify-between">
                <div className="h-10 flex items-end">
                  <div className="font-mono text-[11px] italic text-indigo-500/80 tracking-widest uppercase border-b border-indigo-500/40 select-none pb-1 font-bold">// SEAL STAMP FORWARD //</div>
                </div>
                <div className="space-y-0.5 border-t border-white/[0.1] w-full pt-2">
                  {isEditMode ? (
                    <input
                      type="text"
                      value={principalName}
                      onChange={(e) => setPrincipalName(e.target.value)}
                      className="w-full bg-[#11141d] border border-indigo-500/40 rounded px-1.5 py-1 text-xs text-center text-white"
                    />
                  ) : (
                    <h5 className="font-bold text-gray-200">{principalName}</h5>
                  )}
                  <p className="text-[9px] font-mono uppercase text-gray-500">विद्यालय प्राचार्य / Principal Seal Authority</p>
                </div>
              </div>

            </div>
          </div>

          {/* A4 Paper Margin Note for Gov Standards */}
          <div className="text-center pt-4 text-[9px] font-mono text-gray-500 uppercase tracking-widest border-t border-white/[0.04]">
            PM Shri scholastic cyber fellowship progress auditing standards. Verify checksum records prior to database injection.
          </div>

        </div>
      </div>
    </section>
  );
}
