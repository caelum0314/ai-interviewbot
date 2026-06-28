"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Loader2,
  Send,
  Briefcase,
  UserCircle,
  MessageCircle,
  BarChart3,
  Timer,
  Sparkles,
  MessageSquarePlus,
  Clock,
  AlertCircle,
  Zap,
  Building2,
  Bookmark,
  ThumbsDown,
} from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { QuestionCard } from "@/components/interview/QuestionCard";
import { VoiceRecorder } from "@/components/interview/VoiceRecorder";
import { useInterviewStore } from "@/stores/interviewStore";
import { cn } from "@/lib/utils";
import { isFavorite, isWeak, toggleFavorite, toggleWeak } from "@/utils/favorites";

const FILLER_WORDS = ["然后", "那个", "这个", "就是", "嗯", "啊", "吧", "呢", "其实", "说实话", "我觉得"];

export default function InterviewPage() {
  const router = useRouter();
  const session = useInterviewStore((s) => s.session);
  const submitAnswer = useInterviewStore((s) => s.submitAnswer);
  const submitFollowUpAnswer = useInterviewStore((s) => s.submitFollowUpAnswer);
  const finishInterview = useInterviewStore((s) => s.finishInterview);
  const generateFollowUp = useInterviewStore((s) => s.generateFollowUp);
  const isGenerating = useInterviewStore((s) => s.isGenerating);
  const pendingFollowUp = useInterviewStore((s) => s.session?.pendingFollowUp);
  const isGeneratingFollowUp = useInterviewStore((s) => s.session?.isGeneratingFollowUp);

  const [answer, setAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFinishing, setIsFinishing] = useState(false);
  const [autoSubmit, setAutoSubmit] = useState(false);
  const [answerStartTime, setAnswerStartTime] = useState<number | null>(null);
  const [answerDuration, setAnswerDuration] = useState(0);
  const [favorited, setFavorited] = useState(false);
  const [markedWeak, setMarkedWeak] = useState(false);

  const getTimeLimit = (difficulty: string, pressureMode?: boolean) => {
    const base = (() => {
      switch (difficulty) {
        case "困难":
          return 240;
        case "中等":
          return 180;
        default:
          return 120;
      }
    })();
    return pressureMode ? Math.round(base * 0.6) : base;
  };

  const [timeLeft, setTimeLeft] = useState(120);

  useEffect(() => {
    if (session) {
      const limit = getTimeLimit(session.config.difficulty, session.config.pressureMode);
      setTimeLeft(limit);
      setAnswerStartTime(null);
      setAnswerDuration(0);
      setAnswer("");
      const q = session.questions[session.currentIndex];
      if (q) {
        setFavorited(isFavorite(q.id));
        setMarkedWeak(isWeak(q.id));
      }
    }
  }, [session]);

  useEffect(() => {
    if (isSubmitting || isFinishing || !session) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setAutoSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [session, isSubmitting, isFinishing]);

  useEffect(() => {
    if (autoSubmit && !isSubmitting && !isFinishing) {
      setAutoSubmit(false);
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoSubmit, isSubmitting, isFinishing]);

  useEffect(() => {
    if (!answerStartTime || isSubmitting || isFinishing) return;
    const timer = setInterval(() => {
      setAnswerDuration(Math.floor((Date.now() - answerStartTime) / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, [answerStartTime, isSubmitting, isFinishing]);

  useEffect(() => {
    if (!session && !isGenerating && !isFinishing) {
      router.replace("/");
    }
  }, [session, isGenerating, isFinishing, router]);

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p>正在准备面试…</p>
        </div>
      </div>
    );
  }

  const { config, questions, currentIndex } = session;
  const currentQuestion = questions[currentIndex];
  const progress = (currentIndex / questions.length) * 100;
  const isFollowUp = Boolean(pendingFollowUp);

  const handleSubmit = async () => {
    if (!answer.trim() || isSubmitting) return;
    setIsSubmitting(true);

    if (isFollowUp) {
      submitFollowUpAnswer(answer);
      setAnswer("");
      setIsSubmitting(false);
      return;
    }

    submitAnswer(answer);

    if (currentIndex + 1 >= questions.length) {
      setIsFinishing(true);
      await new Promise((resolve) => setTimeout(resolve, 400));
      await finishInterview();
      router.push("/report");
      return;
    }

    // 生成 AI 追问
    await generateFollowUp();
    if (!pendingFollowUp) {
      setAnswer("");
    }
    setIsSubmitting(false);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleVoiceTranscript = (text: string) => {
    setAnswer((prev) => {
      const next = prev ? prev + " " + text : text;
      if (!answerStartTime) setAnswerStartTime(Date.now());
      return next;
    });
  };

  const handleAnswerChange = (text: string) => {
    setAnswer(text);
    if (text.trim() && !answerStartTime) {
      setAnswerStartTime(Date.now());
    }
  };

  const fillerCount = FILLER_WORDS.reduce((sum, word) => {
    const regex = new RegExp(word, "g");
    const matches = answer.match(regex);
    return sum + (matches ? matches.length : 0);
  }, 0);

  const speakingSpeed = answerDuration > 0 ? Math.round((answer.length / answerDuration) * 60) : 0;

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const handleToggleFavorite = () => {
    if (!currentQuestion) return;
    const next = toggleFavorite(currentQuestion);
    setFavorited(next);
  };

  const handleToggleWeak = () => {
    if (!currentQuestion) return;
    const next = toggleWeak(currentQuestion);
    setMarkedWeak(next);
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Header />
      <main className="pt-16 lg:pl-60">
        <div className="mx-auto max-w-4xl p-4 pb-32 sm:p-6 lg:p-8">
          {/* Top info bar */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 rounded-2xl bg-card p-4 shadow-card"
          >
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-primary" />
                <span className="font-medium text-foreground">{config.jobTitle}</span>
              </div>
              <div className="flex items-center gap-2">
                <UserCircle className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">{config.identity}</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">{config.interviewType}</span>
              </div>
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">{config.difficulty}</span>
              </div>
              {config.companyStyle && config.companyStyle !== "通用" && (
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-primary" />
                  <span className="text-muted-foreground">{config.companyStyle}</span>
                </div>
              )}
              {config.pressureMode && (
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-destructive" />
                  <span className="text-destructive">压力模式</span>
                </div>
              )}
              <div className="ml-auto flex items-center gap-2">
                <Timer className="h-4 w-4 text-primary" />
                <span
                  className={cn(
                    "font-mono text-sm font-bold",
                    timeLeft <= 30 ? "text-destructive" : "text-foreground"
                  )}
                >
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between text-xs font-medium">
                <span className="text-muted-foreground">
                  题目进度 {currentIndex + 1}/{questions.length}
                </span>
                <span className="text-primary">{Math.round(progress)}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full rounded-full gradient-purple"
                />
              </div>
            </div>
          </motion.div>

          {/* Question */}
          <QuestionCard
            question={currentQuestion}
            index={currentIndex}
            total={questions.length}
          />

          {/* 收藏 / 标记薄弱 */}
          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleFavorite}
              className={cn(
                "flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all",
                favorited
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-background text-muted-foreground hover:border-primary/30 hover:text-primary"
              )}
            >
              <Bookmark className={cn("h-3.5 w-3.5", favorited && "fill-current")} />
              {favorited ? "已收藏" : "收藏题目"}
            </button>
            <button
              type="button"
              onClick={handleToggleWeak}
              className={cn(
                "flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all",
                markedWeak
                  ? "border-destructive bg-destructive/10 text-destructive"
                  : "border-border bg-background text-muted-foreground hover:border-destructive/30 hover:text-destructive"
              )}
            >
              <ThumbsDown className={cn("h-3.5 w-3.5", markedWeak && "fill-current")} />
              {markedWeak ? "已标记薄弱" : "标记薄弱"}
            </button>
          </div>

          {/* AI 追问提示 */}
          {isFollowUp && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-5"
            >
              <div className="mb-2 flex items-center gap-2">
                <MessageSquarePlus className="h-4 w-4 text-primary" />
                <span className="text-sm font-bold text-primary">AI 追问</span>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">基于你的回答</span>
              </div>
              <p className="text-base font-medium text-foreground">{pendingFollowUp?.content}</p>
            </motion.div>
          )}

          {isGeneratingFollowUp && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 flex items-center gap-2 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-sm text-primary"
            >
              <Loader2 className="h-4 w-4 animate-spin" />
              AI 正在分析你的回答并生成追问…
            </motion.div>
          )}

          {/* Answer area */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 rounded-3xl bg-card p-6 shadow-card sm:p-8"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-foreground">{isFollowUp ? "追问回答" : "你的回答"}</h3>
                {currentQuestion.aiGenerated && (
                  <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                    <Sparkles className="h-3 w-3" />
                    AI 生成
                  </span>
                )}
              </div>
              <VoiceRecorder onTranscript={handleVoiceTranscript} />
            </div>
            <textarea
              value={answer}
              onChange={(e) => handleAnswerChange(e.target.value)}
              placeholder={
                isFollowUp
                  ? "请针对 AI 追问进行补充回答…"
                  : "请在此输入你的回答，建议使用 STAR 法则组织内容…"
              }
              rows={8}
              className="w-full resize-none rounded-2xl border border-input bg-background p-4 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />

            {/* 实时表达分析 */}
            <div className="mt-4 grid grid-cols-3 gap-3 rounded-2xl bg-muted/50 p-3">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">已用时长</p>
                  <p className="text-sm font-semibold text-foreground">{formatDuration(answerDuration)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">语速</p>
                  <p className="text-sm font-semibold text-foreground">{speakingSpeed} 字/分</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <AlertCircle className={cn("h-4 w-4", fillerCount > 3 ? "text-destructive" : "text-primary")} />
                <div>
                  <p className="text-xs text-muted-foreground">口头禅</p>
                  <p className={cn("text-sm font-semibold", fillerCount > 3 ? "text-destructive" : "text-foreground")}>
                    {fillerCount} 次
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span
                className={cn(
                  "text-xs font-medium",
                  answer.length < 30 ? "text-muted-foreground" : "text-emerald-600"
                )}
              >
                已输入 {answer.length} 字
              </span>
              <button
                onClick={handleSubmit}
                disabled={!answer.trim() || isSubmitting || isGeneratingFollowUp}
                className="flex items-center gap-2 rounded-xl gradient-purple px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    提交中…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    {isFollowUp
                      ? "提交追问"
                      : currentIndex + 1 >= questions.length
                      ? "完成面试"
                      : "提交答案"}
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
