// ============================================
// CommunityAI — Shared TypeScript Interfaces
// lib/types.ts
// OWNED BY: Person 1 — do not edit without permission
// ============================================

export interface UserProfile {
  name: string;
  age: number;
  state: string;
  occupation: string;
  education: string;
  skills: string[];
  incomeRange: string;
  employmentStatus: "employed" | "unemployed" | "self-employed" | "student";
  familySize: number;
  phoneNumber?: string;
}

export interface GovernmentScheme {
  id: string;
  name: string;
  ministry: string;
  category: "agriculture" | "education" | "health" | "housing" | "business" | "women" | "youth" | "senior";
  description: string;
  benefits: string[];
  eligibility: string[];
  requiredDocuments: string[];
  applicationUrl: string;
  deadline?: string;
  fundingAmount?: string;
  state?: string; // null means central scheme
  eligibilityStatus?: EligibilityStatus;
  matchScore?: number;
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  state: string;
  type: "government" | "private" | "ngo";
  category: string;
  description: string;
  requiredSkills: string[];
  requiredEducation: string;
  salaryRange: string;
  skillMatchPercent: number;
  applicationUrl: string;
  postedDate: string;
  deadline: string;
  eligibilityStatus?: EligibilityStatus;
}

export type EligibilityStatus = "eligible" | "partially-eligible" | "not-eligible";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  agentType?: "schemes" | "jobs" | "eligibility" | "application" | "notification";
}

export interface DocumentChecklistItem {
  id: string;
  name: string;
  required: boolean;
  uploaded: boolean;
  description: string;
}

export interface ApplicationStatus {
  id: string;
  schemeOrJobId: string;
  schemeOrJobName: string;
  type: "scheme" | "job";
  status: "pending" | "submitted" | "under-review" | "approved" | "rejected";
  submittedDate?: string;
  lastUpdated: string;
  notes?: string;
}

export interface Notification {
  id: string;
  type: "success" | "warning" | "info" | "error";
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

export interface AgentNode {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: "idle" | "active" | "complete";
  connectedTo: string[];
}

export interface FilterOptions {
  state: string;
  category: string;
  eligibilityStatus: EligibilityStatus | "all";
  searchQuery: string;
}