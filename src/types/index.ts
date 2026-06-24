export type Identity = "应届生" | "社招" | "转行";
export type InterviewType = "行为面试" | "专业面试";
export type Difficulty = "简单" | "中等" | "困难";
export type Level = "优秀" | "良好" | "及格" | "待提高";
export type CompanyStyle = "通用" | "互联网大厂" | "外企" | "国企" | "创业公司" | "金融";
export type Category =
  | "产品经理"
  | "前端开发"
  | "Java开发"
  | "后端开发"
  | "算法工程师"
  | "UI/UX设计"
  | "数据分析师"
  | "运营"
  | "市场"
  | "销售"
  | "人力资源"
  | "项目经理"
  | "公务员"
  | "测试工程师"
  | "运维工程师"
  | "安卓开发"
  | "iOS开发"
  | "数据工程师"
  | "AI工程师"
  | "信息安全"
  | "云计算工程师"
  | "数据科学家"
  | "平面设计师"
  | "工业设计师"
  | "视频剪辑师"
  | "新媒体运营"
  | "电商运营"
  | "品牌公关"
  | "商务拓展"
  | "财务会计"
  | "咨询顾问"
  | "K12教师"
  | "医生"
  | "热点话题";

export interface InterviewConfig {
  jobTitle: string;
  identity: Identity;
  interviewType: InterviewType;
  difficulty: Difficulty;
  resume?: string;
  jd?: string;
  companyStyle?: CompanyStyle;
  pressureMode?: boolean;
}

export interface Question {
  id: string;
  title: string;
  content: string;
  tags: string[];
  difficulty: Difficulty;
  category: Category | string;
  sampleAnswer?: string;
  aiGenerated?: boolean;
  followUps?: string[];
}

export interface Answer {
  questionId: string;
  content: string;
  followUps?: string[];
}

export interface DimensionScore {
  name: string;
  score: number;
  fullScore: number;
}

export interface Report {
  id: string;
  jobTitle: string;
  identity: Identity;
  type: InterviewType;
  difficulty: Difficulty;
  date: string;
  totalScore: number;
  level: Level;
  dimensions: DimensionScore[];
  suggestions: string[];
  comment: string;
  answers: Answer[];
  questions: Question[];
}

export interface UserStats {
  totalPractices: number;
  totalAnswers: number;
  averageScore: number;
  highestScore: number;
  latestScore: number;
  growthCurve: { label: string; score: number }[];
}

export interface InterviewSession {
  config: InterviewConfig;
  questions: Question[];
  answers: Answer[];
  currentIndex: number;
  pendingFollowUp?: {
    questionId: string;
    content: string;
  } | null;
  isGeneratingFollowUp?: boolean;
}
