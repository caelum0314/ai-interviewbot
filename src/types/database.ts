/**
 * 数据库表结构类型定义（用于比赛展示与后续真实后端对接）
 *
 * 推荐实现比例：
 * - 20% 固定题库（question_bank）
 * - 80% AI 动态生成（ai_generated_questions / prompt_logs）
 * - RAG 知识库：company_jd、interview_experiences、star_examples、company_questions
 */

export type DBQuestionType = "行为面试" | "专业面试" | "综合分析" | "结构化";
export type DBDifficulty = "简单" | "中等" | "困难";

export interface DBQuestionBank {
  id: string;
  category: string;
  position: string;
  difficulty: DBDifficulty;
  type: DBQuestionType;
  question: string;
  tags: string[];
  answer_template?: string;
  sample_answer?: string;
  source?: "平台题库" | "企业真题" | "面经" | "AI生成";
  company?: string | null;
  usage_count: number;
  created_at: string;
  updated_at: string;
}

export interface DBInterviewRecord {
  id: string;
  user_id: string;
  position: string;
  identity: string;
  interview_type: DBQuestionType;
  difficulty: DBDifficulty;
  question_id: string;
  question: string;
  answer: string;
  follow_ups?: string[];
  ai_feedback?: string;
  score: number;
  dimension_scores?: {
    岗位匹配度: number;
    逻辑完整度: number;
    表达流畅度: number;
    专业能力: number;
  };
  created_at: string;
}

export interface DBUser {
  id: string;
  nickname: string;
  avatar?: string;
  created_at: string;
}

export interface DBUserStats {
  user_id: string;
  total_practices: number;
  total_answers: number;
  average_score: number;
  highest_score: number;
  latest_score: number;
  growth_curve: { label: string; score: number }[];
  updated_at: string;
}

export interface DBCompany {
  id: string;
  name: string;
  industry: string;
  logo?: string;
}

export interface DBCompanyJD {
  id: string;
  company_id: string;
  position: string;
  content: string;
  keywords: string[];
  created_at: string;
}

export interface DBInterviewExperience {
  id: string;
  company_id: string;
  position: string;
  content: string;
  source: "牛客" | "知乎" | "脉脉" | "小红书" | "用户上传";
  vote_count: number;
  created_at: string;
}

export interface DBSTARExample {
  id: string;
  category: string;
  situation: string;
  task: string;
  action: string;
  result: string;
  tags: string[];
}

export interface DBPromptLog {
  id: string;
  prompt_type: "generate_question" | "follow_up" | "score" | "comment";
  input: Record<string, unknown>;
  output: string;
  model: string;
  latency_ms: number;
  created_at: string;
}
