import { ROLES_PART_1 } from './rolesPart1';
import { ROLES_PART_2 } from './rolesPart2';

export type RoleIconName = 'TrendingUp' | 'Users' | 'ShoppingBag' | 'Handshake';

export interface DailyTask {
  title: string;
  description: string;
}

export interface KpiItem {
  name: string;
  meaning: string;
}

export interface SalaryRangeItem {
  label: string;
  subLabel: string;
  minK: number;
  maxK: number;
  companyTypes?: string[];
  note: string;
}

export interface PrepItem {
  id: string;
  title: string;
  detail: string;
  tag: string;
}

export interface InterviewQuestion {
  id: number;
  question: string;
  difficulty: '基础' | '高频' | '进阶';
  intent: string;
  framework: string;
}

export interface RoleData {
  slug: string;
  name: string;
  shortName: string;
  englishTitle: string;
  tagline: string;
  entrySalaryBadge: string;
  iconName: RoleIconName;
  coachingAvailable: boolean;
  heroSummary: string;
  dailyTasks: DailyTask[];
  kpis: KpiItem[];
  pros: string[];
  cons: string[];
  citySalaries: SalaryRangeItem[];
  expSalaries: SalaryRangeItem[];
  hardSkills: string[];
  prepChecklist: PrepItem[];
  interviewQuestions: InterviewQuestion[];
}

export const ROLES: RoleData[] = [...ROLES_PART_1, ...ROLES_PART_2];

export function getRoleBySlug(slug?: string): RoleData | undefined {
  return ROLES.find((r) => r.slug === slug);
}
