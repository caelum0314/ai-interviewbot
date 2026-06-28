"use client";

import { motion } from "framer-motion";
import { Trash2, FileText } from "lucide-react";
import { Report } from "@/types";
import { getLevelColorClass } from "@/utils/scoringEngine";
import { cn } from "@/lib/utils";

interface HistoryTableProps {
  reports: Report[];
  onDelete: (id: string) => void;
  onView: (report: Report) => void;
}

export function HistoryTable({ reports, onDelete, onView }: HistoryTableProps) {
  if (reports.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl bg-card p-12 text-center shadow-card">
        <FileText className="h-12 w-12 text-muted-foreground/40" />
        <p className="mt-4 text-sm font-medium text-muted-foreground">暂无面试记录</p>
        <p className="text-xs text-muted-foreground/70">完成一次模拟面试后即可在此查看</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl bg-card shadow-card">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/60 text-muted-foreground">
            <tr>
              <th className="px-6 py-4 font-semibold">岗位</th>
              <th className="px-6 py-4 font-semibold">类型</th>
              <th className="px-6 py-4 font-semibold">时间</th>
              <th className="px-6 py-4 font-semibold">分数</th>
              <th className="px-6 py-4 font-semibold">等级</th>
              <th className="px-6 py-4 font-semibold text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {reports.map((report, index) => (
              <motion.tr
                key={report.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="transition-colors hover:bg-muted/30"
              >
                <td className="px-6 py-4 font-medium text-foreground">{report.jobTitle}</td>
                <td className="px-6 py-4 text-muted-foreground">{report.type}</td>
                <td className="px-6 py-4 text-muted-foreground">
                  {new Date(report.date).toLocaleDateString("zh-CN")}
                </td>
                <td className="px-6 py-4 font-bold text-primary">{report.totalScore}</td>
                <td className="px-6 py-4">
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 text-xs font-bold",
                      getLevelColorClass(report.level)
                    )}
                  >
                    {report.level}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onView(report)}
                      className="flex items-center gap-1 rounded-lg bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground transition-colors hover:bg-secondary/80"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      查看报告
                    </button>
                    <button
                      onClick={() => onDelete(report.id)}
                      className="flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      删除
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
