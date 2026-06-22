export interface Theme {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  readCount: number;
  checkinCount: number;
  totalConsultants: number;
  content: string;
  keyPoints: string[];
}

export interface AnswerSection {
  category: string;
  label: string;
  content: string;
}

export interface ScriptAnswer {
  id: string;
  consultantId: string;
  consultantName: string;
  consultantAvatar: string;
  themeId: string;
  sections: AnswerSection[];
  isRecommended: boolean;
  likeCount: number;
  submittedAt: string;
  type: 'voice' | 'text';
}

export interface StoreRank {
  storeId: string;
  storeName: string;
  checkinRate: number;
  excellentCount: number;
  complianceRate: number;
  totalScore: number;
  rank: number;
  memberCount: number;
}

export interface PersonalRank {
  consultantId: string;
  consultantName: string;
  consultantAvatar: string;
  storeName: string;
  checkinStreak: number;
  excellentCount: number;
  complianceRate: number;
  rank: number;
}

export interface ActivityGuide {
  id: string;
  title: string;
  packageInfo: string;
  giftRules: string;
  nonStackable: string[];
  refundPolicy: string;
  validPeriod: string;
  updatedAt: string;
  tag: string;
}

export interface QaAnswer {
  id: string;
  consultantName: string;
  content: string;
  isRecommended: boolean;
  likeCount: number;
  createdAt: string;
}

export interface QaQuestion {
  id: string;
  content: string;
  anonymousName: string;
  createdAt: string;
  answerCount: number;
  answers: QaAnswer[];
  isResolved: boolean;
  tag: string;
}

export interface SupervisorComment {
  id: string;
  themeId: string;
  themeTitle: string;
  supervisorName: string;
  content: string;
  recommendedAnswerId: string;
  createdAt: string;
}

export interface Consultant {
  id: string;
  name: string;
  store: string;
  avatar: string;
  checkinStreak: number;
  totalCheckins: number;
  excellentCount: number;
  complianceRate: number;
}

export type AnswerCategory = '开场共情' | '需求追问' | '方案边界' | '医生衔接' | '价格表达' | '复诊铺垫';

export const ANSWER_CATEGORIES: { key: AnswerCategory; label: string; color: string }[] = [
  { key: '开场共情', label: '开场共情', color: '#7C5CFC' },
  { key: '需求追问', label: '需求追问', color: '#FF6B8A' },
  { key: '方案边界', label: '方案边界', color: '#00B42A' },
  { key: '医生衔接', label: '医生衔接', color: '#FF7D00' },
  { key: '价格表达', label: '价格表达', color: '#165DFF' },
  { key: '复诊铺垫', label: '复诊铺垫', color: '#F77234' },
];
