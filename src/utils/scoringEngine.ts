import { InterviewConfig } from "@/types";

interface ScoreBreakdown {
  total: number;
  lengthScore: number;
  starScore: number;
  dataScore: number;
  caseScore: number;
}

export function calculateScore(answer: string, config: InterviewConfig): ScoreBreakdown {
  const text = answer.trim();
  const length = text.length;

  // 基础长度分：0-30 字 10 分，31-100 字 20 分，101-300 字 30 分，>300 字 35 分
  let lengthScore = 0;
  if (length > 300) lengthScore = 35;
  else if (length > 100) lengthScore = 30;
  else if (length > 30) lengthScore = 20;
  else if (length > 0) lengthScore = 10;

  // STAR 法则：情境/任务/行动/结果 各 10 分
  const starKeywords = [
    /情境|背景|当时|situation/i,
    /任务|目标|负责|task/i,
    /行动|措施|首先|其次|然后|action/i,
    /结果|成效|提升|增长| outcome|result/i,
  ];
  let starScore = 0;
  starKeywords.forEach((regex) => {
    if (regex.test(text)) starScore += 10;
  });

  // 数据支撑：包含数字/百分比
  const hasData = /\d+/.test(text) || /%|百分之/.test(text);
  const dataScore = hasData ? 20 : 0;

  // 案例支撑：包含项目/公司/具体经历
  const caseKeywords = /项目|案例|经历|负责|参与|主导|团队|公司|产品/.test(text);
  const caseScore = caseKeywords ? 15 : 0;

  // 难度系数
  const difficultyMultiplier: Record<string, number> = {
    简单: 1.0,
    中等: 1.05,
    困难: 1.1,
  };
  const multiplier = difficultyMultiplier[config.difficulty] || 1.0;

  let total = Math.round((lengthScore + starScore + dataScore + caseScore) * multiplier);
  total = Math.min(100, Math.max(0, total));

  return { total, lengthScore, starScore, dataScore, caseScore };
}

export function getLevelColorClass(level: string): string {
  switch (level) {
    case "优秀":
      return "text-emerald-600 bg-emerald-50 border-emerald-200";
    case "良好":
      return "text-violet-600 bg-violet-50 border-violet-200";
    case "及格":
      return "text-amber-600 bg-amber-50 border-amber-200";
    default:
      return "text-rose-600 bg-rose-50 border-rose-200";
  }
}
