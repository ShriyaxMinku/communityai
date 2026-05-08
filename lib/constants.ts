// ============================================
// CommunityAI — Shared Constants
// lib/constants.ts
// OWNED BY: Person 1 — do not edit without permission
// ============================================

// ─── APP INFO ─────────────────────────────────────────────────────────────────

export const APP_NAME = "CommunityAI";
export const APP_TAGLINE = "Find Government Schemes and Jobs with AI";
export const APP_DESCRIPTION = "Let AI do the hard work. Discover what you're eligible for, apply in minutes.";

// ─── COLORS (match tailwind config) ──────────────────────────────────────────

export const COLORS = {
  background: "#0A0F1E",
  primary: "#3B82F6",
  primaryHover: "#2563EB",
  text: "#F8FAFC",
  textMuted: "#94A3B8",
  glass: "rgba(255, 255, 255, 0.05)",
  glassBorder: "rgba(255, 255, 255, 0.1)",
  success: "#22C55E",
  warning: "#F59E0B",
  error: "#EF4444",
};

// ─── ELIGIBILITY BADGE STYLES ─────────────────────────────────────────────────

export const ELIGIBILITY_STYLES = {
  "eligible": {
    label: "Eligible",
    color: "bg-green-500/20 text-green-400 border border-green-500/30",
  },
  "partially-eligible": {
    label: "Partially Eligible",
    color: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
  },
  "not-eligible": {
    label: "Not Eligible",
    color: "bg-red-500/20 text-red-400 border border-red-500/30",
  },
};

// ─── NAVIGATION LINKS ─────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Results", href: "/results" },
  { label: "AI Workflow", href: "/workflow" },
];

export const SIDEBAR_LINKS = [
  { label: "Chat", href: "/dashboard", icon: "MessageSquare" },
  { label: "My Profile", href: "/dashboard/profile", icon: "User" },
  { label: "Schemes", href: "/results?tab=schemes", icon: "FileText" },
  { label: "Jobs", href: "/results?tab=jobs", icon: "Briefcase" },
  { label: "Applications", href: "/dashboard/applications", icon: "ClipboardList" },
  { label: "Documents", href: "/dashboard/documents", icon: "FolderOpen" },
  { label: "Notifications", href: "/dashboard/notifications", icon: "Bell" },
];

// ─── FEATURE CARDS (Landing Page) ────────────────────────────────────────────

export const FEATURE_CARDS = [
  {
    icon: "CheckCircle",
    title: "AI Eligibility Checker",
    description: "Instantly know which schemes and jobs you qualify for based on your profile.",
  },
  {
    icon: "Briefcase",
    title: "Job Recommendation Engine",
    description: "AI matches your skills and education to the most relevant job opportunities.",
  },
  {
    icon: "Bell",
    title: "Smart Notifications",
    description: "Get WhatsApp updates on application status, deadlines, and new opportunities.",
  },
  {
    icon: "Cpu",
    title: "Multi-Agent AI Workflow",
    description: "Multiple AI agents work in parallel to research, match, and apply for you.",
  },
];

// ─── HOW IT WORKS STEPS ───────────────────────────────────────────────────────

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: "Enter Your Profile",
    description: "Tell us your age, location, education, income, and skills. Takes less than 2 minutes.",
    icon: "User",
  },
  {
    step: 2,
    title: "AI Matches You",
    description: "Our multi-agent AI searches thousands of schemes and jobs to find your best matches.",
    icon: "Brain",
  },
  {
    step: 3,
    title: "Apply in One Click",
    description: "The Application Agent fills and submits forms on your behalf. You just approve.",
    icon: "MousePointer",
  },
];

// ─── INCOME RANGES ────────────────────────────────────────────────────────────

export const INCOME_RANGES = [
  "Below ₹1,00,000",
  "₹1,00,000 – ₹2,50,000",
  "₹2,50,000 – ₹5,00,000",
  "₹5,00,000 – ₹10,00,000",
  "₹10,00,000 – ₹25,00,000",
  "Above ₹25,00,000",
];

// ─── EDUCATION LEVELS ─────────────────────────────────────────────────────────

export const EDUCATION_LEVELS = [
  "Below 10th",
  "10th Pass",
  "12th Pass",
  "Diploma",
  "Graduate (B.A / B.Sc / B.Com)",
  "Graduate (B.Tech / B.E)",
  "Post Graduate",
  "PhD",
];

// ─── OCCUPATION TYPES ─────────────────────────────────────────────────────────

export const OCCUPATION_TYPES = [
  "Student",
  "Farmer",
  "Small Business Owner",
  "Private Sector Employee",
  "Government Employee",
  "Freelancer",
  "Unemployed",
  "Homemaker",
  "Self Employed",
];

// ─── DEFAULT CHAT MESSAGES ───────────────────────────────────────────────────

export const WELCOME_MESSAGE = `👋 Hi! I'm CommunityAI, your personal government scheme and job assistant.

I can help you:
• 🏛️ Find government schemes you're eligible for
• 💼 Discover job opportunities that match your skills
• 📋 Apply for schemes and jobs automatically
• 📱 Send you WhatsApp updates on your applications

To get started, please fill in your profile on the right, or just tell me a bit about yourself!`;

export const SUGGESTED_PROMPTS = [
  "What schemes am I eligible for?",
  "Find me government jobs in Karnataka",
  "Help me apply for PM Mudra Yojana",
  "What documents do I need?",
  "Show me jobs matching my skills",
];