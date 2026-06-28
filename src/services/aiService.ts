import { Question } from "@/types";
import { getQuestionsByCategory } from "@/utils/questionUtils";

export interface AIQuestionInput {
  jobTitle: string;
  identity: string;
  interviewType: string;
  difficulty: string;
  count?: number;
  resume?: string;
  jd?: string;
  companyStyle?: string;
  pressureMode?: boolean;
}

export interface AIFollowUpInput {
  jobTitle: string;
  question: string;
  answer: string;
  history?: string[];
}

export interface AICommentInput {
  jobTitle: string;
  identity: string;
  interviewType: string;
  difficulty: string;
  totalScore: number;
  dimensions: { name: string; score: number; fullScore: number }[];
  qaPairs: { question: string; answer: string }[];
}

const AI_API_KEY =
  process.env.NEXT_PUBLIC_AI_API_KEY ||
  "e589021fd574463aae48640d4d9962ff.CzE2tU9R6zKDwk55";
const AI_API_URL =
  process.env.NEXT_PUBLIC_AI_API_URL ||
  "https://open.bigmodel.cn/api/paas/v4/chat/completions";
const AI_MODEL = process.env.NEXT_PUBLIC_AI_MODEL || "glm-4-flash-250414";

/**
 * 判断当前是否配置了真实 AI API
 */
export function hasRealAI(): boolean {
  return Boolean(AI_API_KEY && AI_API_URL);
}

/**
 * 构建生成面试题的 prompt
 */
function buildQuestionPrompt(input: AIQuestionInput): string {
  const { jobTitle, identity, interviewType, difficulty, count = 5, resume, jd, companyStyle, pressureMode } = input;

  const styleHint = companyStyle && companyStyle !== "通用" ? `\n目标公司风格：${companyStyle}，题目要符合该风格企业的考察偏好。` : "";
  const pressureHint = pressureMode ? "\n本题用于压力面试，建议设置更具挑战性、更能暴露候选人思维漏洞的题干。" : "";
  const resumeHint = resume?.trim() ? `\n候选人简历关键内容：\n${resume.trim()}` : "";
  const jdHint = jd?.trim() ? `\n岗位 JD：\n${jd.trim()}` : "";

  return `你是一名资深 HR 和面试专家。请针对以下信息生成 ${count} 道真实企业面试题：

岗位：${jobTitle}
经验：${identity}
面试类型：${interviewType}
难度：${difficulty}${styleHint}${pressureHint}${resumeHint}${jdHint}

要求：
1. 题目要贴合岗位特点，符合中国市场真实面试场景
2. 每道题考察一个核心能力点
3. 题目难度分布符合 ${difficulty} 级别
4. 如果提供了简历或 JD，必须从中抽取关键经历、能力要求来设计题目，避免泛泛而谈
5. 输出必须为 JSON 数组格式，不要包含任何其他文字

输出格式：
[
  { "question": "题目内容", "type": "${interviewType}", "difficulty": "${difficulty}", "tags": ["考察点1", "考察点2"] },
  ...
]`;
}

/**
 * 构建追问 prompt
 */
function buildFollowUpPrompt(input: AIFollowUpInput): string {
  const { jobTitle, question, answer, history = [] } = input;
  const historyText = history.length
    ? `本轮已追问：${history.join("；")}`
    : "暂无已追问内容";

  return `你是一名资深面试官，正在面试一名 ${jobTitle} 岗位的候选人。请像真人对话一样追问，不要太模板化。

当前题目：${question}
候选人回答：${answer}
${historyText}

请基于候选人回答，生成 1 个自然、口语化的追问。要求：
1. 问题要具体，针对回答中的某个细节展开
2. 避免使用"请举例说明""谈谈你的看法"这类套路表达
3. 可以反问、可以追问感受、可以追问数据、可以追问当时的选择
4. 避免与"本轮已追问"重复
5. 只输出问题本身，不要任何解释

追问问题：`;
}

/**
 * 调用真实 AI API（OpenAI/DeepSeek 兼容格式）
 */
async function callAI(prompt: string): Promise<string> {
  if (!hasRealAI()) {
    throw new Error("未配置 AI API");
  }

  const res = await fetch(AI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${AI_API_KEY}`,
    },
    body: JSON.stringify({
      model: AI_MODEL,
      messages: [
        { role: "system", content: "你是一个专业的面试题目生成助手。" },
        { role: "user", content: prompt },
      ],
      temperature: 0.8,
    }),
  });

  if (!res.ok) {
    throw new Error(`AI API 请求失败: ${res.status}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content || "";
}

/**
 * 解析 AI 返回的 JSON
 */
type ParsedAIQuestion = Partial<Question> & { question?: string };

function parseAIQuestions(content: string): ParsedAIQuestion[] {
  try {
    const cleaned = content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed)) {
      return parsed as ParsedAIQuestion[];
    }
    if (parsed.questions && Array.isArray(parsed.questions)) {
      return parsed.questions as ParsedAIQuestion[];
    }
    return [];
  } catch {
    return [];
  }
}

/**
 * Mock AI 生成：基于岗位模板 + 随机组合生成多样化题目
 */
function generateMockSampleAnswer(title: string, jobTitle: string, identity: string): string {
  const displayTitle = title.startsWith("AI生成题目") ? "这道题" : `“${title}”`;
  const variations = [
    `如果我来回答${displayTitle}，我会从一段真实经历切入，而不是背套路。作为${identity}${jobTitle}，我会讲一个自己真正参与过的项目，说说当时的情境、我做了什么判断、中间踩过什么坑，最后结果怎么样。重点是让面试官能感受到我的思考过程，而不是只听到一个标准答案。`,
    `面对${displayTitle}，我习惯先交代背景，再讲具体行动，最后用数据收尾。作为${identity}${jobTitle}，我会挑一个和这个问题最相关的经历，不用太多空话，把我是怎么推动事情落地的过程讲清楚，让回答有细节、有说服力。`,
    `我觉得${displayTitle}没有标准答案，关键看你有没有真实的料。我会结合自身作为${identity}${jobTitle}的经历，讲一个具体场景，突出我在其中的角色和贡献，顺便带上一两个数字，让面试官觉得我不是在背模板。`,
    `回答${displayTitle}时，我会先想清楚面试官想考察什么，再从自己的经历里找最匹配的例子。作为${identity}${jobTitle}，我会用比较自然的语气把事情的经过讲出来，包括当时的难点、我的选择，以及最后的结果，避免罗列一二三条。`,
  ];
  return variations[Math.floor(Math.random() * variations.length)];
}

function generateMockQuestions(input: AIQuestionInput): Question[] {
  const { jobTitle, identity, interviewType, difficulty, count = 5, resume, jd, companyStyle, pressureMode } = input;
  const categoryQuestions = getQuestionsByCategory(jobTitle);
  const keywords = extractKeywords(resume, jd);

  // 如果固定题库充足，优先混合抽选 + 改写
  if (categoryQuestions.length >= count) {
    const shuffled = [...categoryQuestions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count).map((q, index) => ({
      ...q,
      id: `ai-${Date.now()}-${index}`,
      title: q.title,
      content: rewriteQuestion(q.content, jobTitle, identity, interviewType, companyStyle, pressureMode, keywords),
      difficulty: difficulty as Question["difficulty"],
      sampleAnswer: generateMockSampleAnswer(q.title, jobTitle, identity),
      aiGenerated: true,
    }));
  }

  // 题库不足时，用通用模板生成
  const templates = getGeneralTemplates(interviewType, difficulty);
  const results: Question[] = [];
  for (let i = 0; i < count; i++) {
    const template = templates[i % templates.length];
    results.push({
      id: `ai-${Date.now()}-${i}`,
      title: template.title,
      content: rewriteQuestion(template.content, jobTitle, identity, interviewType, companyStyle, pressureMode, keywords),
      tags: template.tags,
      difficulty: difficulty as Question["difficulty"],
      category: "AI生成",
      sampleAnswer: generateMockSampleAnswer(template.title, jobTitle, identity),
      aiGenerated: true,
    });
  }
  return results;
}

function extractKeywords(resume?: string, jd?: string): string[] {
  const text = `${resume || ""} ${jd || ""}`;
  if (!text.trim()) return [];
  // 简单提取 2-6 个字的中文技术/业务名词
  const matches = text.match(/[\u4e00-\u9fa5]{2,6}(?=[，、。；,;\s]|$)/g) || [];
  const stopWords = new Set(["工作", "负责", "项目", "公司", "经验", "岗位", "职责", "要求", "任职", "优先", "具备", "熟悉", "了解", "掌握", "能够", "相关", "具有"]);
  const filtered = matches.filter((w) => !stopWords.has(w));
  return Array.from(new Set(filtered)).slice(0, 8);
}

function rewriteQuestion(
  content: string,
  jobTitle: string,
  identity: string,
  interviewType: string,
  companyStyle?: string,
  pressureMode?: boolean,
  keywords: string[] = []
): string {
  let result = content
    .replace(/\{jobTitle\}/g, jobTitle)
    .replace(/\{identity\}/g, identity)
    .replace(/你/g, `作为一名${identity}${jobTitle}，你`)
    .replace(/请/g, `【${interviewType}】请`);

  if (companyStyle && companyStyle !== "通用") {
    result = `【${companyStyle}风格】${result}`;
  }
  if (pressureMode) {
    result = result.replace(/。/g, "，请在一分钟内给出最有说服力的回答。");
    if (!result.includes("一分钟")) {
      result += "（限时一分钟，请快速组织语言）";
    }
  }
  if (keywords.length > 0) {
    const keyword = keywords[Math.floor(Math.random() * keywords.length)];
    if (!result.includes(keyword)) {
      result += ` 其中希望你重点结合「${keyword}」相关经验回答。`;
    }
  }
  return result;
}

function getGeneralTemplates(interviewType: string, difficulty: string): Array<{
  title: string;
  content: string;
  tags: string[];
  sampleAnswer: string;
}> {
  if (interviewType === "行为面试") {
    return [
      {
        title: "自我介绍",
        content: "请做一个 1-2 分钟的自我介绍，重点说明你为什么适合 {jobTitle} 岗位。",
        tags: ["沟通表达", "自我认知"],
        sampleAnswer:
          "我是一名{identity}，主修相关专业并参与过多个实践项目。我具备岗位所需的逻辑思维与执行力，对 {jobTitle} 工作充满热情，希望能在贵司持续成长。",
      },
      {
        title: "项目经历",
        content: "请介绍一个你最有成就感的项目，说明你在其中的角色、挑战和成果。",
        tags: ["项目经验", "STAR法则"],
        sampleAnswer:
          "在xx项目中，我负责需求分析与进度推进。面对资源紧张，我制定了优先级清单并协调团队按期交付，最终用户满意度提升 20%。",
      },
      {
        title: "团队协作",
        content: "请描述一次你与团队成员产生分歧的经历，你是如何处理的？",
        tags: ["团队协作", "冲突处理"],
        sampleAnswer:
          "曾因方案优先级与同事产生分歧。我组织了一次小范围评审，列出各方案的成本收益，最终达成共识并提升了决策质量。",
      },
      {
        title: "抗压能力",
        content: "请举例说明你在高压环境下完成任务的经历。",
        tags: ["抗压能力", "执行力"],
        sampleAnswer:
          "曾在 deadline 前接到紧急需求。我快速拆解任务、加班推进，并与相关方保持同步，最终按时交付且未出现质量问题。",
      },
      {
        title: "职业规划",
        content: "你未来 3 年的职业规划是什么？",
        tags: ["职业规划", "稳定性"],
        sampleAnswer:
          "未来一年夯实 {jobTitle} 基础能力，2-3 年内能独立负责完整项目，长期希望成为该领域的专家并带领团队。",
      },
    ];
  }

  return [
    {
      title: "岗位理解",
      content: "你认为 {jobTitle} 岗位的核心职责是什么？",
      tags: ["岗位认知", "专业理解"],
      sampleAnswer:
        "我认为 {jobTitle} 的核心职责是理解业务目标、拆解关键问题并推动落地。需要具备良好的沟通、分析和执行能力。",
    },
    {
      title: "专业技能",
      content: "请介绍你掌握的与 {jobTitle} 相关的专业技能或工具。",
      tags: ["专业技能", "工具使用"],
      sampleAnswer:
        "我熟练掌握岗位常用工具和方法论，例如数据分析、需求文档撰写、项目管理等，并能根据场景灵活选择。",
    },
    {
      title: "案例分析",
      content: `请分析一个 ${difficulty === "困难" ? "复杂" : "常见"} 的 {jobTitle} 场景问题，并给出解决思路。`,
      tags: ["案例分析", "解决问题"],
      sampleAnswer:
        "我会先明确问题边界和目标，然后收集相关信息，拆解关键影响因素，制定可行方案并评估风险，最后推动执行和复盘。",
    },
    {
      title: "行业认知",
      content: "你如何看待 {jobTitle} 所在领域的最新趋势？",
      tags: ["行业认知", "趋势洞察"],
      sampleAnswer:
        "该领域正在经历数字化和智能化转型，对从业者的数据能力和跨界思维要求越来越高。我会持续学习以保持竞争力。",
    },
    {
      title: "工作方法",
      content: "你平时是如何安排工作优先级和提升效率的？",
      tags: ["时间管理", "工作效率"],
      sampleAnswer:
        "我习惯使用四象限法区分任务优先级，重要紧急的事优先处理。同时通过复盘和工具化提升重复工作效率。",
    },
  ];
}

/**
 * 生成面试题（优先真实 AI，降级为 Mock）
 */
export async function generateAIQuestions(input: AIQuestionInput): Promise<Question[]> {
  if (!hasRealAI()) {
    return generateMockQuestions(input);
  }

  try {
    const prompt = buildQuestionPrompt(input);
    const content = await callAI(prompt);
    const parsed = parseAIQuestions(content);

    if (parsed.length === 0) {
      return generateMockQuestions(input);
    }

    return parsed.map((q, index) => {
      const title = q.title || `AI生成题目 ${index + 1}`;
      return {
        id: `ai-${Date.now()}-${index}`,
        title,
        content: q.content || q.question || "",
        tags: q.tags || [input.interviewType, input.difficulty],
        difficulty: (q.difficulty as Question["difficulty"]) || (input.difficulty as Question["difficulty"]),
        category: q.category || "AI生成",
        sampleAnswer: q.sampleAnswer || generateMockSampleAnswer(title, input.jobTitle, input.identity),
        aiGenerated: true,
      };
    });
  } catch {
    return generateMockQuestions(input);
  }
}

/**
 * 生成追问
 */
export async function generateFollowUp(input: AIFollowUpInput): Promise<string> {
  if (!hasRealAI()) {
    return generateMockFollowUp(input);
  }

  try {
    const prompt = buildFollowUpPrompt(input);
    const content = await callAI(prompt);
    return content.trim() || generateMockFollowUp(input);
  } catch {
    return generateMockFollowUp(input);
  }
}

function generateMockFollowUp(input: AIFollowUpInput): string {
  const { question, answer, history = [] } = input;
  const hasHistory = (hint: string) => history.some((h) => h.includes(hint));

  const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

  // 1. 基于回答中提到的具体事物做自然追问
  if (/用户|客户|消费者/.test(answer) && !hasHistory("用户")) {
    return pick([
      "你提到的这群用户，画像大概是什么样的？",
      "他们最核心的痛点是什么，你是怎么发现的？",
      "当时有没有哪个用户的反馈让你印象特别深？",
    ]);
  }

  if (/数据|指标|转化率|留存|dau|mau|gmv|roi/.test(answer) && !hasHistory("数据")) {
    return pick([
      "这些数据你是怎么拿到的？中间清洗过吗？",
      "除了这个指标，你还会关注哪些配套数据？",
      "如果数据表现不如预期，你第一反应会排查什么？",
    ]);
  }

  if (/团队|同事|跨部门|协作|沟通/.test(answer) && !hasHistory("团队")) {
    return pick([
      "当时团队内部对这个方案分歧大吗？",
      "你是怎么说服相关方配合的？",
      "如果合作方不配合，你一般会怎么处理？",
    ]);
  }

  if (/项目|产品|功能|上线|迭代/.test(answer) && !hasHistory("项目")) {
    return pick([
      "这个项目里，你觉得自己最大的不可替代性在哪？",
      "上线后有没有出现和预期不一样的情况？",
      "如果重来一次，你会把更多精力放在哪里？",
    ]);
  }

  if (/困难|挑战|问题|风险|冲突/.test(answer) && !hasHistory("困难")) {
    return pick([
      "这个困难当时是怎么一步步被解决的？",
      "有没有哪个瞬间让你觉得几乎做不下去？",
      "解决完之后，你最大的收获是什么？",
    ]);
  }

  if (/学习|成长|收获|反思|复盘/.test(answer) && !hasHistory("成长")) {
    return pick([
      "这段经历后来有改变你做事的方式吗？",
      "如果现在遇到类似情况，你会做得更不一样吗？",
    ]);
  }

  // 2. 根据题目类型做定向追问
  const lowerQuestion = question.toLowerCase();
  if (lowerQuestion.includes("自我介绍")) {
    return pick([
      "你刚才提到的经历里，哪一段和这个岗位最相关？",
      "如果用三个词形容自己，你会选哪三个？为什么？",
    ]);
  }

  if (lowerQuestion.includes("为什么") || lowerQuestion.includes("选择")) {
    return pick([
      "这个选择背后，有没有一个具体的触发点？",
      "如果没去成这个方向，你的 Plan B 是什么？",
    ]);
  }

  if (lowerQuestion.includes("规划") || lowerQuestion.includes("未来")) {
    return pick([
      "三年后的你，希望自己在这个领域达到什么状态？",
      "为了达到这个目标，你最近在做哪些准备？",
    ]);
  }

  if (lowerQuestion.includes("项目") || lowerQuestion.includes("经历")) {
    return pick([
      "当时团队有多少人？你具体负责哪一块？",
      "这个项目最后给业务带来了什么变化？",
      "过程中最让你意外的点是什么？",
    ]);
  }

  // 3. 通用但自然的兜底追问，避免重复
  const generic = [
    "能不能再展开讲讲当时的具体细节？",
    "这件事里，你个人最核心的贡献是什么？",
    "如果用一句话总结，你会怎么提炼？",
    "当时有没有哪个决策是你事后觉得最关键的？",
    "这个经历对你现在应聘这个岗位有什么帮助？",
    "听你描述，感觉你做了很多，最想让我记住哪一点？",
    "当时有没有人是反对的？你怎么看待不同的声音？",
    "如果把这个经历讲给完全不懂的人听，你会怎么形容？",
  ];

  const unused = generic.filter((q) => !history.includes(q));
  return unused.length ? pick(unused) : pick(generic);
}

/**
 * 构建综合点评 prompt
 */
function buildCommentPrompt(input: AICommentInput): string {
  const { jobTitle, identity, interviewType, difficulty, totalScore, dimensions, qaPairs } = input;

  const dimensionText = dimensions
    .map((d) => `${d.name}：${d.score}/${d.fullScore}`)
    .join("\n");

  const qaText = qaPairs
    .map((qa, index) => `第 ${index + 1} 题：${qa.question}\n候选人回答：${qa.answer}`)
    .join("\n\n");

  return `你是一名资深面试官，刚结束一场针对 ${jobTitle} 岗位的 ${interviewType}（难度：${difficulty}，候选人身份：${identity}）。

面试总分：${totalScore}/100
各维度得分：
${dimensionText}

面试问答内容：
${qaText}

请基于以上真实面试表现，写一段 80-150 字的综合点评。要求：
1. 像真人面试官一样口语化表达，不要分点、不要列 1/2/3
2. 具体指出 1-2 个亮点和 1-2 个可改进点
3. 点评要和题目、回答内容相关，避免泛泛而谈
4. 只输出点评文字本身，不要标题、不要解释`;
}

/**
 * 生成 AI 综合点评
 */
export async function generateAIComment(input: AICommentInput): Promise<string> {
  if (!hasRealAI()) {
    return generateMockComment(input);
  }

  try {
    const prompt = buildCommentPrompt(input);
    const content = await callAI(prompt);
    return content.trim() || generateMockComment(input);
  } catch {
    return generateMockComment(input);
  }
}

function generateMockComment(input: AICommentInput): string {
  const { totalScore, dimensions } = input;
  const strong = dimensions.filter((d) => d.score >= 20).map((d) => d.name);
  const weak = dimensions.filter((d) => d.score < 18).map((d) => d.name);

  if (totalScore >= 85) {
    return `整体表现比较亮眼，${strong.join("、")}给人印象较深。回答思路清晰，能结合具体场景展开。如果能在${weak.length ? weak.join("、") : "细节深度"}上再加强一些，会更有说服力。`;
  }
  if (totalScore >= 70) {
    return `基础不错，${strong.length ? strong.join("、") + "有可取之处" : "表达比较流畅"}。但${weak.length ? weak.join("、") : "部分回答"}还可以更扎实，建议多补充数据、案例和结构化表达。`;
  }
  return `具备一定的基础，但在${weak.length ? weak.join("、") : "岗位匹配度和表达深度"}上还有较大提升空间。建议后续练习时多结合岗位核心要求，用 STAR 法则组织答案，并补充量化结果。`;
}
