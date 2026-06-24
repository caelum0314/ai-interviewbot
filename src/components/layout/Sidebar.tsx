"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  MessageSquareText,
  FileText,
  History,
  BookOpen,
  Sparkles,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "首页", icon: Home },
  { href: "/interview", label: "模拟面试", icon: MessageSquareText },
  { href: "/report", label: "面试报告", icon: FileText },
  { href: "/history", label: "历史记录", icon: History },
  { href: "/training", label: "训练计划", icon: Target },
  { href: "/question-bank", label: "面试题库", icon: BookOpen },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-60 flex-col border-r border-border bg-card/80 backdrop-blur-xl lg:flex">
      <div className="flex h-20 items-center gap-3 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-purple text-white shadow-lg shadow-primary/25">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-foreground">
            InterviewBot
          </h1>
          <p className="text-xs text-muted-foreground">AI 面试教练</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-4 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-xl bg-secondary"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-3">
                <Icon className="h-5 w-5" />
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4">
        <div className="rounded-2xl gradient-purple-subtle p-4">
          <p className="text-sm font-semibold text-foreground">升级 Pro</p>
          <p className="mt-1 text-xs text-muted-foreground">
            解锁无限次 AI 面试与深度报告分析
          </p>
          <button className="mt-3 w-full rounded-lg bg-primary py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
            了解更多
          </button>
        </div>
      </div>
    </aside>
  );
}
