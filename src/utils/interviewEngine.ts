import { InterviewConfig, Question, Report, Level, DimensionScore, Answer } from "@/types";
import { questionBank } from "@/data/mockData";
import { v4 as uuidv4 } from "uuid";
import { calculateScore } from "./scoringEngine";
import {
  generateAIQuestions,
  generateFollowUp,
  AIQuestionInput,
  AIFollowUpInput,
} from "@/services/aiService";
import { matchCategory, getQuestionsByCategory } from "./questionUtils";

export { matchCategory, getQuestionsByCategory };

export async function generateQuestions(config: InterviewConfig): Promise<Question[]> {
  // 第一层：AI 动态生成（80%）
  const aiInput: AIQuestionInput = {
    jobTitle: config.jobTitle,
    identity: config.identity,
    interviewType: config.interviewType,
    difficulty: config.difficulty,
    count: 5,
    resume: config.resume,
    jd: config.jd,
    companyStyle: config.companyStyle,
    pressureMode: config.pressureMode,
  };

  try {
    const aiQuestions = await generateAIQuestions(aiInput);
    if (aiQuestions.length >= 5) {
      return aiQuestions.slice(0, 5);
    }

    // AI 返回不足 5 题，用固定题库补齐
    const fallback = getQuestionsByCategory(config.jobTitle)
      .filter((q) => !aiQuestions.some((aq) => aq.content === q.content))
      .sort(() => Math.random() - 0.5)
      .slice(0, 5 - aiQuestions.length);

    return [...aiQuestions, ...fallback].map((q) => ({
      ...q,
      id: q.id.startsWith("ai-") ? q.id : `${q.id}-${uuidv4().slice(0, 4)}`,
      difficulty: config.difficulty,
      sampleAnswer: q.sampleAnswer || generateSampleAnswer(q.title),
    }));
  } catch {
    // 第二层：固定题库兜底
    return generateFallbackQuestions(config);
  }
}

function generateFallbackQuestions(config: InterviewConfig): Question[] {
  const category = matchCategory(config.jobTitle);
  const pool = questionBank.filter((q) => q.category === category);

  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, Math.min(5, shuffled.length));

  if (selected.length < 5) {
    const fallback = questionBank
      .filter((q) => q.category !== category)
      .sort(() => Math.random() - 0.5)
      .slice(0, 5 - selected.length);
    selected.push(...fallback);
  }

  return selected.map((q) => ({
    ...q,
    id: `${q.id}-${uuidv4().slice(0, 4)}`,
    difficulty: config.difficulty,
    sampleAnswer: q.sampleAnswer || generateSampleAnswer(q.title),
  }));
}

function generateSampleAnswer(title: string): string {
  return `针对“${title}”这一问题，建议从岗位实际出发，结合具体案例进行回答。先简要说明背景，再描述你采取的行动与思考过程，最后量化结果并总结经验。这样能够充分体现你的专业能力与岗位匹配度。`;
}

export async function generateQuestionFollowUp(
  config: InterviewConfig,
  question: Question,
  answer: Answer
): Promise<string | null> {
  const input: AIFollowUpInput = {
    jobTitle: config.jobTitle,
    question: question.content,
    answer: answer.content,
    history: answer.followUps || [],
  };

  try {
    const followUp = await generateFollowUp(input);
    return followUp;
  } catch {
    return null;
  }
}

export function generateReport(
  config: InterviewConfig,
  questions: Question[],
  answers: { questionId: string; content: string }[]
): Report {
  const dimensions: DimensionScore[] = [
    { name: "岗位匹配度", score: 0, fullScore: 25 },
    { name: "逻辑完整度", score: 0, fullScore: 25 },
    { name: "表达流畅度", score: 0, fullScore: 25 },
    { name: "专业能力", score: 0, fullScore: 25 },
  ];

  let totalBaseScore = 0;
  answers.forEach((answer) => {
    const score = calculateScore(answer.content, config);
    totalBaseScore += score.total;
  });

  const avgScore = answers.length ? totalBaseScore / answers.length : 0;
  const clamped = Math.min(100, Math.max(0, avgScore));

  dimensions[0].score = Math.round(Math.min(25, clamped * 0.25 + (config.interviewType === "专业面试" ? 2 : 0)));
  dimensions[1].score = Math.round(Math.min(25, clamped * 0.25 + 2));
  dimensions[2].score = Math.round(Math.min(25, clamped * 0.25));
  dimensions[3].score = Math.round(Math.min(25, clamped * 0.25 + (config.difficulty === "困难" ? 2 : 0)));

  const totalScore = dimensions.reduce((sum, d) => sum + d.score, 0);

  let level: Level = "待提高";
  if (totalScore >= 90) level = "优秀";
  else if (totalScore >= 80) level = "良好";
  else if (totalScore >= 60) level = "及格";

  const suggestions = generateSuggestions(answers, dimensions);
  const comment = generateComment(totalScore, dimensions, answers);

  return {
    id: uuidv4(),
    jobTitle: config.jobTitle,
    identity: config.identity,
    type: config.interviewType,
    difficulty: config.difficulty,
    date: new Date().toISOString(),
    totalScore,
    level,
    dimensions,
    suggestions,
    comment,
    answers,
    questions,
  };
}

function generateSuggestions(
  answers: { content: string }[],
  dimensions: DimensionScore[]
): string[] {
  const suggestions: string[] = [];
  const hasShortAnswer = answers.some((a) => a.content.length < 40);
  const hasData = answers.some((a) => /\d+%?|提升|下降|增长|增加/.test(a.content));
  const hasStar = answers.some((a) =>
    /情境|任务|行动|结果|situation|task|action|result|背景|目标|措施|成效/i.test(a.content)
  );
  const weakDimension = dimensions.reduce((min, d) => (d.score < min.score ? d : min));

  if (hasShortAnswer) suggestions.push("部分回答过于简短，建议适当展开，补充背景与细节。");
  if (!hasData) suggestions.push("增加项目量化结果，用数据体现个人贡献与业务价值。");
  if (!hasStar) suggestions.push("建议采用 STAR 法则（情境-任务-行动-结果）组织答案，提升逻辑完整度。");

  if (suggestions.length < 3) {
    suggestions.push(`针对“${weakDimension.name}”维度，可结合岗位核心要求进一步强化表达。`);
  }

  return suggestions.slice(0, 3);
}

function generateComment(
  totalScore: number,
  dimensions: DimensionScore[],
  answers: { content: string }[]
): string {
  const hasData = answers.some((a) => /\d+%?|提升|下降|增长|增加/.test(a.content));
  const hasStar = answers.some((a) =>
    /情境|任务|行动|结果|situation|task|action|result|背景|目标|措施|成效/i.test(a.content)
  );

  const strong = dimensions.filter((d) => d.score >= 20).map((d) => d.name);
  const weak = dimensions.filter((d) => d.score < 18).map((d) => d.name);

  let comment = "";
  if (totalScore >= 85) comment += "你的表现非常亮眼，";
  else if (totalScore >= 70) comment += "你的整体表现不错，";
  else comment += "你具备一定的基础，";

  if (strong.length) {
    comment += `${strong.join("、")}表现较好；`;
  }
  if (weak.length) {
    comment += `${weak.join("、")}还有提升空间。`;
  } else {
    comment += "各维度表现较为均衡。";
  }

  if (!hasData) comment += "但回答中缺少数据支撑，建议补充量化结果。";
  if (!hasStar) comment += "建议采用 STAR 法则组织答案，让经历更有说服力。";

  return comment;
}
