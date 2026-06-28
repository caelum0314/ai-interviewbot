"use client";

import { motion } from "framer-motion";

interface SuggestionListProps {
  suggestions: string[];
}

export function SuggestionList({ suggestions }: SuggestionListProps) {
  return (
    <div className="space-y-3">
      {suggestions.map((suggestion, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + index * 0.1 }}
          className="flex items-start gap-3 rounded-xl bg-secondary/50 p-4"
        >
          <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            {index + 1}
          </div>
          <p className="text-sm leading-relaxed text-foreground">{suggestion}</p>
        </motion.div>
      ))}
    </div>
  );
}
