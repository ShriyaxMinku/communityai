// ============================================
// CommunityAI — Shared Dummy Data
// lib/dummyData.ts
// OWNED BY: Person 1 — do not edit without permission
// ============================================

import { GovernmentScheme, JobListing, DocumentChecklistItem, AgentNode } from "./types";

// ─── GOVERNMENT SCHEMES ───────────────────────────────────────────────────────

export const DUMMY_SCHEMES: GovernmentScheme[] = [
  {
    id: "scheme-001",
    name: "PM Kisan Samman Nidhi",
    ministry: "Ministry of Agriculture",
    category: "agriculture",
    description: "Direct income support of ₹6,000 per year to farmer families across India.",
    benefits: [
      "₹6,000 annual financial support",
      "Paid in 3 installments of ₹2,000",
      "Direct bank transfer",
    ],
    eligibility: [
      "Must be a farmer or farmer family",
      "Should own cultivable land",
      "Annual income below ₹2,00,000",
    ],
    requiredDocuments: ["Aadhaar Card", "Bank Passbook", "Land Ownership Records", "Income Certificate"],
    applicationUrl: "https://pmkisan.gov.in",
    fundingAmount: "₹6,000/year",
    eligibilityStatus: "eligible",
    matchScore: 95,
  },
  {
    id: "scheme-002",
    name: "Pradhan Mantri Mudra Yojana",
    ministry: "Ministry of Finance",
    category: "business",
    description: "Provides loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises.",
    benefits: [
      "Loans up to ₹10 lakh",
      "No collateral required",
      "Low interest rates",
      "3 categories: Shishu, Kishor, Tarun",
    ],
    eligibility: [
      "Must be a small business owner",
      "Non-farm enterprise",
      "Indian citizen",
      "Age between 18-65 years",
    ],
    requiredDocuments: ["Aadhaar Card", "PAN Card", "Business Plan", "Bank Statement (6 months)", "Address Proof"],
    applicationUrl: "https://mudra.org.in",
    fundingAmount: "Up to ₹10 lakh",
    eligibilityStatus: "eligible",
    matchScore: 88,
  },
  {
    id: "scheme-003",
    name: "Startup India Seed Fund",
    ministry: "Ministry of Commerce and Industry",
    category: "business",
    description: "Financial assistance for startups for proof of concept, prototype development, and market entry.",
    benefits: [
      "Up to ₹20 lakh for proof of concept",
      "Up to ₹50 lakh for market entry",
      "Mentorship support",
      "Network access",
    ],
    eligibility: [
      "DPIIT recognized startup",
      "Less than 2 years old",
      "Not received more than ₹10 lakh funding",
      "Technology-based innovation",
    ],
    requiredDocuments: ["DPIIT Certificate", "Business Plan", "Incorporation Certificate", "PAN Card", "Bank Details"],
    applicationUrl: "https://startupindia.gov.in",
    fundingAmount: "Up to ₹50 lakh",
    eligibilityStatus: "partially-eligible",
    matchScore: 72,
  },
  {
    id: "scheme-004",
    name: "Ayushman Bharat - PM Jan Arogya Yojana",
    ministry: "Ministry of Health and Family Welfare",
    category: "health",
    description: "Health cover of ₹5 lakh per family per year for secondary and tertiary care hospitalization.",
    benefits: [
      "₹5 lakh health cover per family per year",
      "Covers 1,393+ medical procedures",
      "Cashless and paperless treatment",
      "No cap on family size",
    ],
    eligibility: [
      "Must be in SECC database",
      "Below Poverty Line families",
      "Annual family income below ₹2,50,000",
    ],
    requiredDocuments: ["Aadhaar Card", "Ration Card", "Income Certificate", "SECC Data Proof"],
    applicationUrl: "https://pmjay.gov.in",
    fundingAmount: "₹5 lakh/family/year",
    eligibilityStatus: "eligible",
    matchScore: 90,
  },
  {
    id: "scheme-005",
    name: "National Scholarship Portal — Post Matric",
    ministry: "Ministry of Education",
    category: "education",
    description: "Scholarships for students from minority communities pursuing post-matric education.",
    benefits: [
      "Full tuition fee coverage",
      "Monthly maintenance allowance",
      "Book and stationery allowance",
    ],
    eligibility: [
      "Must be from minority community",
      "Annual family income below ₹2 lakh",
      "Minimum 50% marks in previous exam",
      "Enrolled in recognized institution",
    ],
    requiredDocuments: ["Aadhaar Card", "Income Certificate", "Community Certificate", "Mark Sheets", "Bank Passbook"],
    applicationUrl: "https://scholarships.gov.in",
    eligibilityStatus: "partially-eligible",
    matchScore: 65,
  },
  {
    id: "scheme-006",
    name: "Pradhan Mantri Awas Yojana (Urban)",
    ministry: "Ministry of Housing and Urban Affairs",
    category: "housing",
    description: "Affordable housing for urban poor including slum dwellers and EWS/LIG/MIG categories.",
    benefits: [
      "Interest subsidy up to 6.5%",
      "Subsidy on home loans",
      "Direct construction assistance",
      "Slum redevelopment support",
    ],
    eligibility: [
      "Urban area resident",
      "Does not own a pucca house",
      "Annual income below ₹18 lakh (MIG)",
      "First-time homebuyer",
    ],
    requiredDocuments: ["Aadhaar Card", "Income Proof", "Address Proof", "Bank Statement", "Property Documents"],
    applicationUrl: "https://pmaymis.gov.in",
    fundingAmount: "Up to ₹2.67 lakh subsidy",
    eligibilityStatus: "eligible",
    matchScore: 80,
  },
];

// ─── JOB LISTINGS ─────────────────────────────────────────────────────────────

export const DUMMY_JOBS: JobListing[] = [
  {
    id: "job-001",
    title: "Junior Software Developer",
    company: "Karnataka e-Governance Services",
    location: "Bengaluru, Karnataka",
    state: "Karnataka",
    type: "government",
    category: "Technology",
    description: "Develop and maintain e-governance portals for Karnataka state government services.",
    requiredSkills: ["JavaScript", "React", "Node.js", "SQL"],
    requiredEducation: "B.Tech / BCA / MCA",
    salaryRange: "₹4,00,000 – ₹6,00,000/year",
    skillMatchPercent: 92,
    applicationUrl: "https://kpsc.kar.nic.in",
    postedDate: "2025-04-15",
    deadline: "2025-05-30",
    eligibilityStatus: "eligible",
  },
  {
    id: "job-002",
    title: "Data Entry Operator",
    company: "National Informatics Centre",
    location: "Delhi, NCR",
    state: "Delhi",
    type: "government",
    category: "Administration",
    description: "Data entry and management for government digital records systems.",
    requiredSkills: ["MS Office", "Typing", "Data Management"],
    requiredEducation: "12th Pass / Any Graduate",
    salaryRange: "₹2,50,000 – ₹3,50,000/year",
    skillMatchPercent: 78,
    applicationUrl: "https://nic.in/careers",
    postedDate: "2025-04-20",
    deadline: "2025-06-01",
    eligibilityStatus: "eligible",
  },
  {
    id: "job-003",
    title: "Community Outreach Coordinator",
    company: "Pratham Education Foundation",
    location: "Mumbai, Maharashtra",
    state: "Maharashtra",
    type: "ngo",
    category: "Social Work",
    description: "Coordinate education programs for underprivileged children across Mumbai slums.",
    requiredSkills: ["Communication", "Community Mobilization", "Hindi", "Marathi"],
    requiredEducation: "Graduate in Social Work / Any Graduate",
    salaryRange: "₹3,00,000 – ₹4,50,000/year",
    skillMatchPercent: 85,
    applicationUrl: "https://pratham.org/careers",
    postedDate: "2025-04-10",
    deadline: "2025-05-25",
    eligibilityStatus: "eligible",
  },
  {
    id: "job-004",
    title: "AI/ML Engineer",
    company: "Infosys BPM",
    location: "Pune, Maharashtra",
    state: "Maharashtra",
    type: "private",
    category: "Technology",
    description: "Build machine learning models for enterprise clients in the BFSI sector.",
    requiredSkills: ["Python", "TensorFlow", "Machine Learning", "SQL", "AWS"],
    requiredEducation: "B.Tech in CS / Data Science / AI",
    salaryRange: "₹8,00,000 – ₹14,00,000/year",
    skillMatchPercent: 70,
    applicationUrl: "https://infosys.com/careers",
    postedDate: "2025-04-18",
    deadline: "2025-06-15",
    eligibilityStatus: "partially-eligible",
  },
  {
    id: "job-005",
    title: "Agriculture Field Officer",
    company: "NABARD",
    location: "Hyderabad, Telangana",
    state: "Telangana",
    type: "government",
    category: "Agriculture",
    description: "Support rural farmers with credit linkage and agricultural development programs.",
    requiredSkills: ["Agriculture Knowledge", "Rural Communication", "Telugu", "MS Office"],
    requiredEducation: "B.Sc Agriculture / MBA Agribusiness",
    salaryRange: "₹6,00,000 – ₹9,00,000/year",
    skillMatchPercent: 60,
    applicationUrl: "https://nabard.org/careers",
    postedDate: "2025-04-05",
    deadline: "2025-05-20",
    eligibilityStatus: "partially-eligible",
  },
  {
    id: "job-006",
    title: "Health Worker (ASHA)",
    company: "National Health Mission",
    location: "Jaipur, Rajasthan",
    state: "Rajasthan",
    type: "government",
    category: "Healthcare",
    description: "Community health worker supporting maternal and child health in rural Rajasthan.",
    requiredSkills: ["Healthcare Basics", "Hindi", "Community Engagement"],
    requiredEducation: "10th Pass",
    salaryRange: "₹1,80,000 – ₹2,40,000/year",
    skillMatchPercent: 88,
    applicationUrl: "https://nhm.gov.in/careers",
    postedDate: "2025-04-22",
    deadline: "2025-06-10",
    eligibilityStatus: "eligible",
  },
];

// ─── DOCUMENT CHECKLIST ───────────────────────────────────────────────────────

export const DUMMY_DOCUMENTS: DocumentChecklistItem[] = [
  { id: "doc-001", name: "Aadhaar Card", required: true, uploaded: false, description: "12-digit unique identity number issued by UIDAI" },
  { id: "doc-002", name: "PAN Card", required: true, uploaded: false, description: "Permanent Account Number for tax purposes" },
  { id: "doc-003", name: "Income Certificate", required: true, uploaded: false, description: "Issued by local government authority" },
  { id: "doc-004", name: "Bank Passbook", required: true, uploaded: false, description: "First page with account details and IFSC code" },
  { id: "doc-005", name: "Address Proof", required: true, uploaded: false, description: "Utility bill, ration card, or voter ID" },
  { id: "doc-006", name: "Educational Certificates", required: false, uploaded: false, description: "Mark sheets and degree certificates" },
  { id: "doc-007", name: "Caste Certificate", required: false, uploaded: false, description: "If applicable, issued by SDM/Tehsildar" },
  { id: "doc-008", name: "Passport Photo", required: true, uploaded: false, description: "Recent passport size photograph" },
];

// ─── AGENT WORKFLOW NODES ─────────────────────────────────────────────────────

export const AGENT_NODES: AgentNode[] = [
  { id: "user", name: "User Input", description: "Profile & preferences entered", icon: "User", status: "complete", connectedTo: ["master"] },
  { id: "master", name: "Master AI Agent", description: "Orchestrates all sub-agents", icon: "Brain", status: "active", connectedTo: ["schemes", "jobs"] },
  { id: "schemes", name: "Schemes Agent", description: "Finds eligible government schemes", icon: "FileText", status: "idle", connectedTo: ["eligibility"] },
  { id: "jobs", name: "Jobs Agent", description: "Matches relevant job listings", icon: "Briefcase", status: "idle", connectedTo: ["eligibility"] },
  { id: "eligibility", name: "Eligibility Agent", description: "Verifies and ranks matches", icon: "CheckCircle", status: "idle", connectedTo: ["notification"] },
  { id: "notification", name: "Notification Agent", description: "Sends WhatsApp updates", icon: "Bell", status: "idle", connectedTo: [] },
];

// ─── INDIAN STATES ────────────────────────────────────────────────────────────

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu & Kashmir", "Ladakh", "Puducherry",
];

// ─── SCHEME CATEGORIES ────────────────────────────────────────────────────────

export const SCHEME_CATEGORIES = [
  "All", "Agriculture", "Education", "Health", "Housing", "Business", "Women", "Youth", "Senior"
];