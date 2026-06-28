"use client";

import { motion } from "framer-motion";
import { Heart, Play } from "lucide-react";
import { Question } from "@/types";
import { difficultyColor } from "@/data/mockData";
import { cn } from "@/lib/utils";

interface QuestionCardProps {
  question: Question;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onPractice: (question: Question) => void;
  delay?: number;
}

export function QuestionCard({
  question,
  isFavorite,
  onToggleFavorite,
  onPractice,
  delay = 0,
}: QuestionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="group flex flex-col rounded-3xl bg-card p-5 shadow-card transition-all duration-300 hover:shadow-card-hover sm:p-6"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <span
          className={cn(
            "rounded-full border px-2.5 py-0.5 text-xs font-bold",
            difficultyColor[question.difficulty]
          )}
        >
          {question.difficulty}
        </span>
        <button
          onClick={() => onToggleFavorite(question.id)}
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
            isFavorite
              ? "bg-rose-100 text-rose-500"
              : "bg-muted text-muted-foreground hover:bg-rose-50 hover:text-rose-500"
          )}
        >
          <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
        </button>
      </div>

      <h3 className="mb-2 text-base font-bold text-foreground">{question.title}</h3>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
        {question.content}
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        {question.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground"
          >
            {tag}
          </span>
        ))}
      </div>

      <button
        onClick={() => onPractice(question)}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-secondary py-2.5 text-sm font-bold text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        <Play className="h-4 w-4" />
        开始练习
      </button>
    </motion.div>
  );
}
