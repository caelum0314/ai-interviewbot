"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Target,
  TrendingUp,
  Calendar,
  Zap,
  BarChart3,
  Award,
} from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { InterviewForm } from "@/components/home/InterviewForm";
import { DailyQuestion } from "@/components/home/DailyQuestion";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { GrowthChart } from "@/components/dashboard/GrowthChart";
import { computeUserStats } from "@/utils/storage";
import { UserStats } from "@/types";

export default function HomePage() {
  const [stats, setStats] = useState<UserStats | null>(null);

  useEffect(() => {
    setStats(computeUserStats());
  }, []);

  if (!stats) return null;

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Header />
      <main className="pt-16 lg:pl-60">
        <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              准备好你的下一次面试了吗？
            </h1>
            <p className="mt-2 text-base text-muted-foreground">
              AI 面试教练将基于你的岗位与身份，生成高匹配度题目并给出专业评分与优化建议。
            </p>
          </motion.div>

          {/* Stats */}
          <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatsCard
              title="累计练习"
              value={stats.totalPractices}
              icon={Calendar}
              trend="+1 本周"
              delay={0}
            />
            <StatsCard
              title="累计答题"
              value={stats.totalAnswers}
              icon={Target}
              delay={0.1}
            />
            <StatsCard
              title="平均得分"
              value={stats.averageScore}
              icon={BarChart3}
              trend="稳步提升"
              delay={0.2}
            />
            <StatsCard
              title="最高得分"
              value={stats.highestScore}
              icon={Trophy}
              delay={0.3}
            />
          </div>

          <div className="grid gap-8 lg:grid-cols-5">
            {/* Left: Form */}
            <div className="lg:col-span-3">
              <InterviewForm />
            </div>

            {/* Right: Dashboard cards */}
            <div className="space-y-6 lg:col-span-2">
              {/* Latest score */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="rounded-3xl bg-card p-6 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">最近一次成绩</p>
                    <p className="mt-2 text-4xl font-extrabold text-gradient">
                      {stats.latestScore || "--"}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {stats.latestScore >= 80
                        ? "表现优异，继续保持！"
                        : "继续练习，下一次会更好"}
                    </p>
                  </div>
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
                    <Award className="h-8 w-8" />
                  </div>
                </div>
              </motion.div>

              {/* Daily question */}
              <DailyQuestion />

              {/* Growth chart */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="rounded-3xl bg-card p-6 shadow-card"
              >
                <div className="mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <h3 className="font-bold text-foreground">能力成长曲线</h3>
                </div>
                {stats.growthCurve.length > 1 ? (
                  <GrowthChart data={stats.growthCurve} />
                ) : (
                  <div className="flex h-64 flex-col items-center justify-center rounded-2xl bg-muted text-center">
                    <TrendingUp className="h-10 w-10 text-muted-foreground/50" />
                    <p className="mt-2 text-sm text-muted-foreground">
                      完成更多面试即可查看成长曲线
                    </p>
                  </div>
                )}
              </motion.div>

              {/* Quick tips */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="rounded-3xl gradient-purple-subtle p-6"
              >
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  <h3 className="font-bold text-foreground">面试小贴士</h3>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    用 STAR 法则组织行为面试答案
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    多用数据量化项目成果
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    回答控制在 1.5-2 分钟为佳
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
