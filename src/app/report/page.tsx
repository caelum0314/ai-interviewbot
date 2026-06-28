"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  RotateCcw,
  Home,
  History,
  MessageSquare,
  Lightbulb,
  BookOpen,
  ChevronRight,
  TrendingUp,
  Target,
} from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { ScoreRing } from "@/components/report/ScoreRing";
import { DimensionBars } from "@/components/report/DimensionBars";
import { RadarChart } from "@/components/report/RadarChart";
import { SuggestionList } from "@/components/report/SuggestionList";
import { SampleAnswerModal } from "@/components/report/SampleAnswerModal";
import { useInterviewStore } from "@/stores/interviewStore";
import { Report } from "@/types";
import { getHistoryReports } from "@/utils/storage";
import { cn } from "@/lib/utils";

export default function ReportPage() {
  const router = useRouter();
  const currentReport = useInterviewStore((s) => s.currentReport);
  const resetSession = useInterviewStore((s) => s.resetSession);

  const [report, setReport] = useState<Report | null>(null);
  const [previousReport, setPreviousReport] = useState<Report | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalQuestion, setModalQuestion] = useState({ title: "", answer: "" });

  useEffect(() => {
    const history = getHistoryReports();
    if (currentReport) {
      setReport(currentReport);
      setPreviousReport(history[0]?.id === currentReport.id ? history[1] || null : history[0] || null);
    } else {
      // 从最近历史记录加载
      if (history.length > 0) {
        setReport(history[0]);
      }
      if (history.length > 1) {
        setPreviousReport(history[1]);
      }
    }
  }, [currentReport]);

  if (!report) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <p className="text-muted-foreground">暂无面试报告</p>
          <button
            onClick={() => router.push("/")}
            className="mt-4 rounded-xl bg-primary px-5 py-2 text-sm font-bold text-primary-foreground"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  const openSample = (title: string, answer: string) => {
    setModalQuestion({ title, answer });
    setModalOpen(true);
  };

  const handleRestart = () => {
    resetSession();
    router.push("/");
  };

  const passRate = Math.min(95, Math.round(report.totalScore * 0.9 + (report.level === "优秀" ? 5 : 0)));
  const scoreChange = previousReport ? report.totalScore - previousReport.totalScore : 0;

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Header />
      <main className="pt-16 lg:pl-60">
        <div className="mx-auto max-w-5xl p-4 pb-24 sm:p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
              面试报告
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {report.jobTitle} · {report.identity} · {report.type} ·{" "}
              {new Date(report.date).toLocaleString("zh-CN")}
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Score ring */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-3xl bg-card p-6 shadow-card sm:p-8"
            >
              <ScoreRing report={report} />
            </motion.div>

            {/* Dimensions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-3xl bg-card p-6 shadow-card sm:p-8 lg:col-span-2"
            >
              <h2 className="mb-5 text-lg font-bold text-foreground">维度分析</h2>
              <DimensionBars dimensions={report.dimensions} />
            </motion.div>
          </div>

          {/* Radar chart & pass rate */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-6 rounded-3xl bg-card p-6 shadow-card sm:p-8"
          >
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-foreground">能力雷达图</h2>
                <p className="text-sm text-muted-foreground">
                  {previousReport ? "本次与上次能力分布对比" : "直观展示你在四个核心维度上的能力分布"}
                </p>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-primary/5 p-3">
                <Target className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">预估面试通过率</p>
                  <p className="text-xl font-bold text-primary">{passRate}%</p>
                </div>
              </div>
            </div>
            <div className="mx-auto max-w-md">
              <RadarChart
                dimensions={report.dimensions}
                previousDimensions={previousReport?.dimensions}
              />
            </div>
            {previousReport && (
              <div className="mt-4 flex items-center justify-center gap-2 text-sm">
                <TrendingUp className={cn("h-4 w-4", scoreChange >= 0 ? "text-emerald-600" : "text-destructive")} />
                <span className={scoreChange >= 0 ? "text-emerald-600" : "text-destructive"}>
                  较上次{scoreChange >= 0 ? "提升" : "下降"} {Math.abs(scoreChange)} 分
                </span>
              </div>
            )}
          </motion.div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {/* Comment */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-3xl bg-card p-6 shadow-card sm:p-8"
            >
              <div className="mb-4 flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-bold text-foreground">AI 综合点评</h2>
              </div>
              <p className="text-sm leading-relaxed text-foreground">{report.comment}</p>
            </motion.div>

            {/* Suggestions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="rounded-3xl bg-card p-6 shadow-card sm:p-8"
            >
              <div className="mb-4 flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-bold text-foreground">改进建议</h2>
              </div>
              <SuggestionList suggestions={report.suggestions} />
            </motion.div>
          </div>

          {/* Sample answers */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 rounded-3xl bg-card p-6 shadow-card sm:p-8"
          >
            <div className="mb-4 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-bold text-foreground">示范回答</h2>
            </div>
            <div className="space-y-3">
              {report.questions.slice(0, 3).map((q) => (
                <button
                  key={q.id}
                  onClick={() => openSample(q.title, q.sampleAnswer || "暂无示范回答")}
                  className="flex w-full items-center justify-between rounded-xl bg-muted p-4 text-left transition-colors hover:bg-muted/80"
                >
                  <span className="text-sm font-medium text-foreground">{q.title}</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <button
              onClick={handleRestart}
              className="flex items-center gap-2 rounded-xl bg-secondary px-5 py-3 text-sm font-bold text-secondary-foreground transition-colors hover:bg-secondary/80"
            >
              <RotateCcw className="h-4 w-4" />
              重新练习
            </button>
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-bold text-foreground transition-colors hover:bg-muted"
            >
              <Home className="h-4 w-4" />
              返回首页
            </button>
            <button
              onClick={() => router.push("/history")}
              className="flex items-center gap-2 rounded-xl gradient-purple px-5 py-3 text-sm font-bold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl"
            >
              <History className="h-4 w-4" />
              查看历史记录
            </button>
          </motion.div>
        </div>
      </main>

      <SampleAnswerModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalQuestion.title}
        answer={modalQuestion.answer}
      />
    </div>
  );
}
