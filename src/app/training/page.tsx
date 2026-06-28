"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Target, Calendar, TrendingUp, Zap, BookOpen, ArrowRight, Lightbulb } from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { getHistoryReports } from "@/utils/storage";
import { getWeakQuestions, getFavorites } from "@/utils/favorites";
import { Report } from "@/types";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface TrainingTask {
  day: number;
  title: string;
  description: string;
  type: "练习" | "学习" | "复盘";
  tags: string[];
}

function generatePlan(report: Report | null, weakQuestions: string[], favorites: string[]): TrainingTask[] {
  const weakDimensions = report
    ? report.dimensions.filter((d) => d.score < d.fullScore * 0.75).map((d) => d.name)
    : [];

  const plan: TrainingTask[] = [];

  plan.push({
    day: 1,
    title: "诊断复盘",
    description: report
      ? `最近一次得分 ${report.totalScore}，薄弱环节：${weakDimensions.join("、") || "整体表现均衡"}。先回顾报告中的优化建议。`
      : "完成一次模拟面试，获取能力诊断报告。",
    type: "复盘",
    tags: ["诊断", "复盘"],
  });

  if (weakDimensions.includes("岗位匹配度")) {
    plan.push({
      day: 2,
      title: "岗位理解强化",
      description: "针对目标岗位的核心职责、业务场景、能力模型进行系统梳理，并用 3 句话总结岗位价值。",
      type: "学习",
      tags: ["岗位认知", "业务理解"],
    });
  }

  if (weakDimensions.includes("逻辑完整度") || weakDimensions.length === 0) {
    plan.push({
      day: 3,
      title: "STAR 法则专项训练",
      description: "挑选 3 个过往经历，用 STAR 法则（情境-任务-行动-结果）重新组织，每个经历控制在 2 分钟内。",
      type: "练习",
      tags: ["STAR 法则", "结构化表达"],
    });
  }

  if (weakDimensions.includes("表达流畅度") || weakDimensions.length === 0) {
    plan.push({
      day: 4,
      title: "口头表达脱敏训练",
      description: "用语音输入回答 5 道行为面试题，重点关注减少口头禅、控制语速在 200-250 字/分钟。",
      type: "练习",
      tags: ["语音表达", "口头禅"],
    });
  }

  if (weakDimensions.includes("专业能力")) {
    plan.push({
      day: 5,
      title: "专业知识查漏补缺",
      description: "整理目标岗位 10 个核心知识点，针对不熟悉的 3 个知识点查阅资料并做笔记。",
      type: "学习",
      tags: ["专业知识", "技能树"],
    });
  }

  const weakQ = weakQuestions.length > 0 ? weakQuestions[0] : "项目经历深挖";
  plan.push({
    day: 6,
    title: "薄弱题目重做",
    description: `针对标记的薄弱题「${weakQ}」重新组织答案，要求比上一次多补充 30% 的细节与数据。`,
    type: "练习",
    tags: ["薄弱突破", "重复训练"],
  });

  if (favorites.length > 0) {
    plan.push({
      day: 7,
      title: "收藏题目回顾",
      description: `复习 ${favorites.length} 道收藏题目，尝试用不同角度回答，避免答案模板化。`,
      type: "练习",
      tags: ["收藏复习", "多角度思考"],
    });
  }

  plan.push({
    day: plan.length + 1,
    title: "全真模拟面试",
    description: "开启一次完整模拟面试，启用压力模式，检验一周训练成果。",
    type: "练习",
    tags: ["全真模拟", "压力测试"],
  });

  return plan.map((task, index) => ({ ...task, day: index + 1 }));
}

export default function TrainingPage() {
  const [latestReport, setLatestReport] = useState<Report | null>(null);
  const [weakQuestions, setWeakQuestions] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const reports = getHistoryReports();
    setLatestReport(reports[0] || null);
    setWeakQuestions(getWeakQuestions().map((q) => q.title));
    setFavorites(getFavorites().map((q) => q.title));
  }, []);

  const plan = generatePlan(latestReport, weakQuestions, favorites);
  const weakDimensions = latestReport
    ? latestReport.dimensions.filter((d) => d.score < d.fullScore * 0.75)
    : [];

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Header />
      <main className="pt-16 lg:pl-60">
        <div className="mx-auto max-w-5xl p-4 pb-20 sm:p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              我的训练计划
            </h1>
            <p className="mt-2 text-base text-muted-foreground">
              基于历史报告和薄弱题目，为你生成的专属提升路径
            </p>
          </motion.div>

          <div className="mb-8 grid gap-6 lg:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-3xl bg-card p-6 shadow-card"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">当前优先级</p>
                  <p className="text-lg font-bold text-foreground">
                    {weakDimensions.length > 0 ? weakDimensions[0].name : "综合提升"}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-3xl bg-card p-6 shadow-card"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">薄弱 / 收藏题目</p>
                  <p className="text-lg font-bold text-foreground">
                    {weakQuestions.length} / {favorites.length}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-3xl bg-card p-6 shadow-card"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">最新得分</p>
                  <p className="text-lg font-bold text-foreground">
                    {latestReport ? latestReport.totalScore : "--"}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-3xl bg-card p-6 shadow-card sm:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <Calendar className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-bold text-foreground">7 天训练安排</h2>
            </div>

            <div className="space-y-4">
              {plan.map((task, index) => (
                <motion.div
                  key={task.day}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex gap-4 rounded-2xl border border-border bg-background p-4 transition-colors hover:border-primary/30"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-sm font-bold text-secondary-foreground">
                    D{task.day}
                  </div>
                  <div className="flex-1">
                    <div className="mb-1 flex items-center gap-2">
                      <h3 className="font-bold text-foreground">{task.title}</h3>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-xs font-semibold",
                          task.type === "练习"
                            ? "bg-primary/10 text-primary"
                            : task.type === "学习"
                            ? "bg-emerald-500/10 text-emerald-600"
                            : "bg-amber-500/10 text-amber-600"
                        )}
                      >
                        {task.type}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{task.description}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {task.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-6 flex flex-col gap-4 rounded-3xl gradient-purple-subtle p-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3">
              <Lightbulb className="h-5 w-5 text-primary" />
              <div>
                <p className="font-bold text-foreground">今天就开始训练？</p>
                <p className="text-sm text-muted-foreground">建议每天完成 1 个任务，保持节奏更容易看到进步</p>
              </div>
            </div>
            <Link
              href="/interview"
              className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Zap className="h-4 w-4" />
              开始模拟面试
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
