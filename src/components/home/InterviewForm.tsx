"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Briefcase,
  UserCircle,
  MessageCircle,
  BarChart3,
  Loader2,
  Sparkles,
  FileText,
  Building2,
  Zap,
  FileSearch,
} from "lucide-react";
import { InterviewConfig, Identity, InterviewType, Difficulty, CompanyStyle } from "@/types";
import { useInterviewStore } from "@/stores/interviewStore";
import { cn } from "@/lib/utils";

const companyStyles: { value: CompanyStyle; label: CompanyStyle }[] = [
  { value: "通用", label: "通用" },
  { value: "互联网大厂", label: "互联网大厂" },
  { value: "外企", label: "外企" },
  { value: "国企", label: "国企" },
  { value: "创业公司", label: "创业公司" },
  { value: "金融", label: "金融" },
];

const identities: { value: Identity; label: Identity }[] = [
  { value: "应届生", label: "应届生" },
  { value: "社招", label: "社招" },
  { value: "转行", label: "转行" },
];

const interviewTypes: { value: InterviewType; label: InterviewType }[] = [
  { value: "行为面试", label: "行为面试" },
  { value: "专业面试", label: "专业面试" },
];

const difficulties: { value: Difficulty; label: Difficulty }[] = [
  { value: "简单", label: "简单" },
  { value: "中等", label: "中等" },
  { value: "困难", label: "困难" },
];

const jobExamples = ["产品经理", "前端开发工程师", "Java 开发工程师", "运营专员", "市场专员", "公务员"];

export function InterviewForm() {
  const router = useRouter();
  const startInterview = useInterviewStore((s) => s.startInterview);
  const [isLoading, setIsLoading] = useState(false);
  const [config, setConfig] = useState<InterviewConfig>({
    jobTitle: "",
    identity: "社招",
    interviewType: "行为面试",
    difficulty: "中等",
    resume: "",
    jd: "",
    companyStyle: "通用",
    pressureMode: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!config.jobTitle.trim() || isLoading) return;

    setIsLoading(true);
    await startInterview(config);
    router.push("/interview");
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      onSubmit={handleSubmit}
      className="rounded-3xl bg-card p-6 shadow-card sm:p-8"
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-foreground">创建模拟面试</h2>
          <p className="text-sm text-muted-foreground">AI 将为你生成 5 道岗位匹配题</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* 岗位名称 */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
            <Briefcase className="h-4 w-4 text-primary" />
            岗位名称
          </label>
          <input
            type="text"
            value={config.jobTitle}
            onChange={(e) => setConfig({ ...config, jobTitle: e.target.value })}
            placeholder="例如：产品经理、前端开发工程师"
            className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            {jobExamples.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => setConfig({ ...config, jobTitle: example })}
                className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        {/* 身份选择 */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
            <UserCircle className="h-4 w-4 text-primary" />
            身份选择
          </label>
          <div className="grid grid-cols-3 gap-3">
            {identities.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setConfig({ ...config, identity: item.value })}
                className={cn(
                  "rounded-xl border px-3 py-3 text-sm font-medium transition-all duration-200",
                  config.identity === item.value
                    ? "border-primary bg-secondary text-primary shadow-sm"
                    : "border-border bg-background text-muted-foreground hover:border-primary/30 hover:text-foreground"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 面试类型 */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
            <MessageCircle className="h-4 w-4 text-primary" />
            面试类型
          </label>
          <div className="grid grid-cols-2 gap-3">
            {interviewTypes.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setConfig({ ...config, interviewType: item.value })}
                className={cn(
                  "rounded-xl border px-3 py-3 text-sm font-medium transition-all duration-200",
                  config.interviewType === item.value
                    ? "border-primary bg-secondary text-primary shadow-sm"
                    : "border-border bg-background text-muted-foreground hover:border-primary/30 hover:text-foreground"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 难度 */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
            <BarChart3 className="h-4 w-4 text-primary" />
            难度
          </label>
          <div className="grid grid-cols-3 gap-3">
            {difficulties.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setConfig({ ...config, difficulty: item.value })}
                className={cn(
                  "rounded-xl border px-3 py-3 text-sm font-medium transition-all duration-200",
                  config.difficulty === item.value
                    ? "border-primary bg-secondary text-primary shadow-sm"
                    : "border-border bg-background text-muted-foreground hover:border-primary/30 hover:text-foreground"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 目标公司风格 */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
            <Building2 className="h-4 w-4 text-primary" />
            目标公司风格
          </label>
          <div className="grid grid-cols-3 gap-3">
            {companyStyles.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setConfig({ ...config, companyStyle: item.value })}
                className={cn(
                  "rounded-xl border px-3 py-3 text-sm font-medium transition-all duration-200",
                  config.companyStyle === item.value
                    ? "border-primary bg-secondary text-primary shadow-sm"
                    : "border-border bg-background text-muted-foreground hover:border-primary/30 hover:text-foreground"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 简历 */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
            <FileText className="h-4 w-4 text-primary" />
            个人简历（可选）
          </label>
          <textarea
            value={config.resume}
            onChange={(e) => setConfig({ ...config, resume: e.target.value })}
            placeholder="粘贴你的简历关键内容，AI 会基于经历生成追问"
            rows={4}
            className="w-full resize-none rounded-xl border border-input bg-background p-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {/* JD */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
            <FileSearch className="h-4 w-4 text-primary" />
            岗位 JD（可选）
          </label>
          <textarea
            value={config.jd}
            onChange={(e) => setConfig({ ...config, jd: e.target.value })}
            placeholder="粘贴招聘信息或岗位描述，AI 会按 JD 能力模型出题"
            rows={4}
            className="w-full resize-none rounded-xl border border-input bg-background p-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {/* 压力面试模式 */}
        <div className="flex items-center justify-between rounded-xl border border-border bg-background p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">压力面试模式</p>
              <p className="text-xs text-muted-foreground">更短限时、更犀利追问、连续施压</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setConfig({ ...config, pressureMode: !config.pressureMode })}
            className={cn(
              "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
              config.pressureMode ? "bg-primary" : "bg-muted"
            )}
          >
            <span
              className={cn(
                "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                config.pressureMode ? "translate-x-6" : "translate-x-1"
              )}
            />
          </button>
        </div>

        <button
          type="submit"
          disabled={!config.jobTitle.trim() || isLoading}
          className="group flex w-full items-center justify-center gap-2 rounded-2xl gradient-purple py-4 text-base font-bold text-white shadow-lg shadow-primary/25 transition-all duration-200 hover:shadow-xl hover:shadow-primary/30 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              AI 生成题目中…
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5 transition-transform group-hover:rotate-12" />
              开始模拟面试
            </>
          )}
        </button>
      </div>
    </motion.form>
  );
}
