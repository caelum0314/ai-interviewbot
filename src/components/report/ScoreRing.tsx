"use client";

import { motion } from "framer-motion";
import { Report } from "@/types";
import { getLevelColorClass } from "@/utils/scoringEngine";
import { cn } from "@/lib/utils";

interface ScoreRingProps {
  report: Report;
}

export function ScoreRing({ report }: ScoreRingProps) {
  const radius = 80;
  const stroke = 12;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (report.totalScore / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-48 w-48 items-center justify-center">
        <svg height={radius * 2} width={radius * 2} className="-rotate-90">
          <circle
            stroke="#ede9fe"
            strokeWidth={stroke}
            fill="transparent"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          <motion.circle
            stroke="#7c3aed"
            strokeWidth={stroke}
            strokeLinecap="round"
            fill="transparent"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ strokeDasharray: `${circumference} ${circumference}` }}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="text-4xl font-extrabold text-foreground"
          >
            {report.totalScore}
          </motion.span>
          <span className="text-xs font-medium text-muted-foreground">总分 100</span>
        </div>
      </div>
      <span
        className={cn(
          "mt-4 rounded-full border px-4 py-1 text-sm font-bold",
          getLevelColorClass(report.level)
        )}
      >
        {report.level}
      </span>
    </div>
  );
}
