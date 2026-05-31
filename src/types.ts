/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Activity {
  id: string;
  title: string;
  desc: string;
  iconName: string;
  badge?: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
}

export interface ActivityBlock {
  id: string;
  title: string;
  tagline: string;
  colorTheme: "pink" | "cyan" | "emerald" | "orange" | "purple";
  iconName: string;
  activities: Activity[];
}

export interface PhishingEmail {
  id: string;
  sender: string;
  senderEmail: string;
  subject: string;
  body: string;
  isPhishing: boolean;
  explanation: string;
  clues: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  creator: string;
  grade: string;
  category: "all" | "content" | "cyber" | "data" | "hardware" | "logic";
  desc: string;
  tags: string[];
  likes: number;
  stars: number;
  imagePrompt: string; // Thematic prompt
  tempLikes?: number;
  tempStars?: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
