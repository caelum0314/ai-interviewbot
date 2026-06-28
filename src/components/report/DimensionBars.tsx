"use client";

import { motion } from "framer-motion";
import { DimensionScore } from "@/types";

interface DimensionBarsProps {
  dimensions: DimensionScore[];
}

export function DimensionBars({ dimensions }: DimensionBarsProps) {
  return (
    <div className="space-y-5">
      {dimensions.map((dimension, index) => {
        const percentage = (dimension.score / dimension.fullScore) * 100;
        return (
          <div key={dimension.name}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-semibold text-foreground">{dimension.name}</span>
              <span className="font-bold text-primary">
                {dimension.score}/{dimension.fullScore}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="h-full rounded-full gradient-purple"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
