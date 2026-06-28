"use client";

import { motion } from "framer-motion";
import { Question } from "@/types";
import { Lightbulb, Sparkles } from "lucide-react";

interface QuestionCardProps {
  question: Question;
  index: number;
  total: number;
}

export function QuestionCard({ question, index, total }: QuestionCardProps) {
  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.35 }}
      className="rounded-3xl bg-card p-6 shadow-card sm:p-8"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
          <Lightbulb className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            第 {index + 1} 题 / 共 {total} 题
          </p>
          <h2 className="text-lg font-bold text-foreground">{question.title}</h2>
        </div>
        {question.aiGenerated && (
          <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
            <Sparkles className="h-3 w-3" />
            AI 生成
          </span>
        )}
      </div>

      <p className="text-lg leading-relaxed text-foreground sm:text-xl">
        {question.content}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {question.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
