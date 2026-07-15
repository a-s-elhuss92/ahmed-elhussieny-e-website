/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Track = 'academic' | 'automotive' | 'all';
export type Theme = 'cyber-emerald' | 'academic-blueprint' | 'auto-amber' | 'chalkboard' | 'formula-crimson';

export interface CourseItem {
  id: string;
  title: string;
  platform: string;
  rating: number;
  students: number;
  duration: string;
  price: string;
  desc: string;
  syllabus: string[];
  imagePath: string;
  link?: string;
}

export interface MediaItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  type: 'image' | 'video';
  imagePath: string;
}

export interface CVExperience {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  track: 'academic' | 'automotive' | 'hybrid';
  responsibilities: string[];
  skillsGained: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  notes: string;
  skillsGained?: string[];
}

export interface CertificationItem {
  name: string;
  body: string;
  year: string;
  desc: string;
  imagePath?: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'educational' | 'automotive' | 'hybrid';
  description: string;
  longDescription?: string;
  tags: string[];
  outcomes: string[];
  iconName: string; // key of lucide-react icons
  link?: string;
}

export interface SkillGroup {
  category: string;
  track: 'academic' | 'automotive' | 'hybrid';
  skills: { name: string; level: number; description?: string }[];
}

export interface DiagnosticScenario {
  id: string;
  symptom: string;
  obdCode: string;
  system: string;
  classroomQuestion: string; // The academic teaching angle
  pedagogicalStrategy: string; // How to explain it to a student
  technicalDiagnosis: string; // What's actually wrong (automotive angle)
  engineeringSolution: string; // How to fix it
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface AcademicCourse {
  code: string;
  name: string;
  description: string;
}

export interface PotentialCourseCategory {
  category: string;
  courses: string[];
}

export interface PhilosophyPillar {
  title: string;
  description: string;
  bullets: string[];
}

export interface CompetitionItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  description: string;
  achievements?: string[];
  imagePath?: string;
  github?: string;
  linkedin?: string;
  feedback?: string;
  technicalChallenges?: string[];
  awardCertificateUrl?: string;
}


