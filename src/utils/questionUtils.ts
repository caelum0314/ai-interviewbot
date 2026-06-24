import { Question } from "@/types";
import { questionBank } from "@/data/mockData";

export function matchCategory(jobTitle: string): string {
  const title = jobTitle.toLowerCase();
  // 新增岗位分类（需在宽泛匹配之前）
  if (title.includes("测试工程师") || title.includes("qa") || title.includes("测试开发") || title.includes("质量保证")) return "测试工程师";
  if (title.includes("运维工程师") || title.includes("运维") || title.includes("sre") || title.includes("devops")) return "运维工程师";
  if (title.includes("安卓开发") || title.includes("安卓") || title.includes("android")) return "安卓开发";
  if (title.includes("ios开发") || title.includes("ios") || title.includes("苹果开发")) return "iOS开发";
  if (title.includes("数据工程师") || title.includes("数据工程") || title.includes("etl") || title.includes("大数据开发")) return "数据工程师";
  if (title.includes("ai工程师") || title.includes("人工智能") || title.includes("机器学习工程师") || title.includes("深度学习")) return "AI工程师";
  if (title.includes("信息安全") || title.includes("网络安全") || title.includes("渗透测试") || title.includes("安全工程师") || title.includes("安服")) return "信息安全";
  if (title.includes("云计算工程师") || title.includes("云计算") || title.includes("云原生") || title.includes("aws")) return "云计算工程师";
  if (title.includes("数据科学家") || title.includes("数据科学") || title.includes("data scientist")) return "数据科学家";
  if (title.includes("平面设计师") || title.includes("平面设计") || title.includes("视觉设计")) return "平面设计师";
  if (title.includes("工业设计师") || title.includes("工业设计") || title.includes("产品造型")) return "工业设计师";
  if (title.includes("视频剪辑师") || title.includes("视频剪辑") || title.includes("后期") || title.includes("剪辑师")) return "视频剪辑师";
  if (title.includes("新媒体运营") || title.includes("新媒体") || title.includes("短视频运营") || title.includes("自媒体")) return "新媒体运营";
  if (title.includes("电商运营") || title.includes("电商")) return "电商运营";
  if (title.includes("品牌公关") || title.includes("公关") || title.includes("pr") || title.includes("品牌传播")) return "品牌公关";
  if (title.includes("商务拓展") || title.includes("bd") || title.includes("商务合作")) return "商务拓展";
  if (title.includes("财务会计") || title.includes("财务") || title.includes("会计") || title.includes("出纳")) return "财务会计";
  if (title.includes("咨询顾问") || title.includes("咨询") || title.includes("顾问")) return "咨询顾问";
  if (title.includes("k12教师") || title.includes("教师") || title.includes("老师") || title.includes("k12")) return "K12教师";
  if (title.includes("医生") || title.includes("医师") || title.includes("临床") || title.includes("大夫")) return "医生";
  if (title.includes("热点") || title.includes("ai趋势") || title.includes("esg") || title.includes("数字化") || title.includes("远程办公")) return "热点话题";
  // 现有岗位分类
  if (title.includes("产品") || title.includes("产品经理")) return "产品经理";
  if (title.includes("前端") || title.includes("前端开发") || title.includes("frontend")) return "前端开发";
  if (title.includes("java") || title.includes("java开发")) return "Java开发";
  if (title.includes("后端") || title.includes("后端开发") || title.includes("backend")) return "后端开发";
  if (title.includes("算法") || title.includes("算法工程师")) return "算法工程师";
  if (title.includes("ui") || title.includes("ux") || title.includes("设计师") || title.includes("设计")) return "UI/UX设计";
  if (title.includes("数据") || title.includes("数据分析") || title.includes("数据分析师")) return "数据分析师";
  if (title.includes("运营")) return "运营";
  if (title.includes("市场") || title.includes("营销") || title.includes("品牌")) return "市场";
  if (title.includes("销售")) return "销售";
  if (title.includes("人力") || title.includes("hr") || title.includes("招聘")) return "人力资源";
  if (title.includes("项目") || title.includes("项目经理") || title.includes("pm")) return "项目经理";
  if (title.includes("公务员") || title.includes("结构化")) return "公务员";
  return "产品经理";
}

export function getQuestionsByCategory(jobTitle: string): Question[] {
  const category = matchCategory(jobTitle);
  return questionBank.filter((q) => q.category === category);
}
