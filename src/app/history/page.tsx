"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Trash2 } from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { HistoryTable } from "@/components/history/HistoryTable";
import { useInterviewStore } from "@/stores/interviewStore";
import { getHistoryReports, deleteReport } from "@/utils/storage";
import { Report } from "@/types";

export default function HistoryPage() {
  const router = useRouter();
  const setCurrentReport = useInterviewStore((s) => s.setCurrentReport);
  const [reports, setReports] = useState<Report[]>([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<string>("全部");

  useEffect(() => {
    setReports(getHistoryReports());
  }, []);

  const filteredReports = useMemo(() => {
    return reports.filter((r) => {
      const matchSearch =
        r.jobTitle.toLowerCase().includes(search.toLowerCase()) ||
        r.type.includes(search);
      const matchType = filterType === "全部" || r.type === filterType;
      return matchSearch && matchType;
    });
  }, [reports, search, filterType]);

  const handleDelete = (id: string) => {
    deleteReport(id);
    setReports(getHistoryReports());
  };

  const handleView = (report: Report) => {
    setCurrentReport(report);
    router.push("/report");
  };

  const handleClear = () => {
    if (confirm("确定要清空所有历史记录吗？此操作不可恢复。")) {
      // 简单清空后重新加载页面
      localStorage.removeItem("interview-bot-history");
      setReports([]);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Header />
      <main className="pt-16 lg:pl-60">
        <div className="mx-auto max-w-6xl p-4 pb-24 sm:p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
                历史记录
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">查看和管理你的所有模拟面试记录</p>
            </div>
            <button
              onClick={handleClear}
              className="flex items-center gap-2 self-start rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-100"
            >
              <Trash2 className="h-4 w-4" />
              清空记录
            </button>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6 flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="搜索岗位或类型…"
                className="w-full rounded-xl border border-input bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="relative">
              <SlidersHorizontal className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full appearance-none rounded-xl border border-input bg-card py-2.5 pl-10 pr-8 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 sm:w-40"
              >
                <option value="全部">全部类型</option>
                <option value="行为面试">行为面试</option>
                <option value="专业面试">专业面试</option>
              </select>
            </div>
          </motion.div>

          <HistoryTable
            reports={filteredReports}
            onDelete={handleDelete}
            onView={handleView}
          />
        </div>
      </main>
    </div>
  );
}
