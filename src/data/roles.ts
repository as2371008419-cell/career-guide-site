import { ROLES_PART_1 } from './rolesPart1';
import { ROLES_PART_2 } from './rolesPart2';
import { ROLES_PART_3 } from './rolesPart3';
import { ROLES_PART_4 } from './rolesPart4';

export type LifecycleStage = 'product-tech' | 'growth' | 'operations' | 'monetization';

export type RoleIconName =
  | 'TrendingUp'
  | 'Users'
  | 'ShoppingBag'
  | 'Handshake'
  | 'Layers'
  | 'Palette'
  | 'Code2'
  | 'BarChart3'
  | 'Megaphone'
  | 'MessageSquareHeart'
  | 'Sparkles'
  | 'Briefcase';

export interface StageMeta {
  id: LifecycleStage;
  stepNo: string;
  shortTitle: string;
  title: string;
  subtitle: string;
}

export const LIFECYCLE_STAGES: StageMeta[] = [
  {
    id: 'product-tech',
    stepNo: '01',
    shortTitle: '01 产研',
    title: '阶段 01 · 产研设计',
    subtitle: '把产品做出来',
  },
  {
    id: 'growth',
    stepNo: '02',
    shortTitle: '02 增长',
    title: '阶段 02 · 增长获客',
    subtitle: '把流量买进来 / 引过来',
  },
  {
    id: 'operations',
    stepNo: '03',
    shortTitle: '03 运营',
    title: '阶段 03 · 运营转化',
    subtitle: '把用户留住 / 卖货变现',
  },
  {
    id: 'monetization',
    stepNo: '04',
    shortTitle: '04 变现',
    title: '阶段 04 · 商业变现',
    subtitle: '把收入与大单做起来',
  },
];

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
  stage: LifecycleStage;
  /** 主理人一线深耕、支持 1v1 垂类陪跑的 4 大核心高光岗 */
  isFeaturedCoaching: boolean;
  /** 兼容字段 */
  coachingAvailable: boolean;
  /** 是否适合零实习/跨专业同学快速入门 */
  zeroInternFriendly: boolean;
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

export const ROLES: RoleData[] = [
  ...ROLES_PART_3,
  ...ROLES_PART_1,
  ...ROLES_PART_2,
  ...ROLES_PART_4,
];

export const FEATURED_ROLES: RoleData[] = ROLES.filter((r) => r.isFeaturedCoaching);

export function getRoleBySlug(slug?: string): RoleData | undefined {
  return ROLES.find((r) => r.slug === slug);
}

export function getRolesByStage(stage: LifecycleStage): RoleData[] {
  // 同阶段内把主理人深耕高光岗置顶展示
  return ROLES.filter((r) => r.stage === stage).sort(
    (a, b) => Number(b.isFeaturedCoaching) - Number(a.isFeaturedCoaching)
  );
}
