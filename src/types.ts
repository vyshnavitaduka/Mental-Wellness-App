/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export interface MoodConfig {
  level: MoodLevel;
  label: string;
  emoji: string;
  color: string;
  bgLight: string;
  expression: string;
}

export interface JournalEntry {
  id: string;
  date: string; // ISO String or YYYY-MM-DD
  mood: MoodLevel;
  note: string;
  tags: string[];
  sleepHours?: number;
  socialConnected?: boolean;
}

export interface Persona {
  id: string;
  name: string;
  tagline: string;
  age: number;
  role: string;
  avatarSeed: string;
  bio: string;
  goals: string[];
  frustrations: string[];
  habits: string[];
  empathyQuote: string;
  therapyRelationship: string;
}

export interface CompetitorAudit {
  name: string;
  logo: string;
  onboardingScore: number;
  frictionScore: number;
  insightsScore: number;
  privacyScore: number;
  cons: string[];
  pros: string[];
  whitespaceOpportunity: string;
}

export interface AffinityNote {
  id: string;
  category: "Habit" | "Pain Point" | "Need" | "Desire";
  text: string;
  source: string; // e.g. "P3, 28F"
  tags: string[];
}

export interface IA_Grouping {
  categoryName: string;
  items: string[];
  agreementRate: number;
}
