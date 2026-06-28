"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb, ChevronRight, RefreshCw } from "lucide-react";
import { questionBank } from "@/data/mockData";
import { Question } from "@/types";

function getDailySeed() {
  const today = new Date();
  return today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
}

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function getDailyQuestion(): Question {
  const seed = getDailySeed();
  const index = Math.floor(seededRandom(seed) * questionBank.length);
  return questionBank[index];
}

export function DailyQuestion() {
  const [question, setQuestion] = useState<Question | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    setQuestion(getDailyQuestion());
  }, []);

  const refresh = () => {
    const random = questionBank[Math.floor(Math.random() * questionBank.length)];
    setQuestion(random);
    setShowAnswer(false);
  };

  if (!question) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className="rounded-3xl bg-card p-6 shadow-card"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          <h3 className="font-bold text-foreground">每日一题</h3>
        </div>
        <button
          onClick={refresh}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-muted/80"
          aria-label="换一题"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      <div className="rounded-2xl bg-muted p-4">
        <div className="mb-2 flex flex-wrap gap-2">
          <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
            {question.category}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              question.difficulty === "困难"
                ? "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300"
                : question.difficulty === "中等"
                ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
                : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
            }`}
          >
            {question.difficulty}
          </span>
        </div>
        <p className="text-sm font-medium leading-relaxed text-foreground">{question.content}</p>
      </div>

      {showAnswer ? (
        <div className="mt-3 rounded-2xl border border-border bg-background p-4">
          <p className="text-sm leading-relaxed text-muted-foreground">{question.sampleAnswer}</p>
        </div>
      ) : null}

      <button
        onClick={() => setShowAnswer(!showAnswer)}
        className="mt-4 flex w-full items-center justify-center gap-1 rounded-xl bg-secondary py-2.5 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-secondary/80"
      >
        {showAnswer ? "隐藏示范回答" : "查看示范回答"}
        <ChevronRight className="h-4 w-4" />
      </button>
    </motion.div>
  );
}
