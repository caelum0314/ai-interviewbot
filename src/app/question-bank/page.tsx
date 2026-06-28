"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, Tag } from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { QuestionCard } from "@/components/question-bank/QuestionCard";
import { questionBank, categoryOrder } from "@/data/mockData";
import { useInterviewStore } from "@/stores/interviewStore";
import { Question, InterviewConfig } from "@/types";
import { cn } from "@/lib/utils";
import { getFavorites, toggleFavorite as toggleFavoriteUtil } from "@/utils/favorites";

const topics = [
  { key: "全部专题", match: () => true },
  { key: "大厂真题", match: (q: Question) => q.tags.some((t) => ["阿里", "腾讯", "字节", "美团", "百度", "大厂"].includes(t)) },
  { key: "公务员结构化", match: (q: Question) => q.category === "公务员" || q.tags.includes("结构化") },
  { key: "外企案例", match: (q: Question) => q.tags.includes("案例面试") || q.tags.includes("Consulting") },
  { key: "AI/科技", match: (q: Question) => q.tags.some((t) => ["AI", "人工智能", "大模型", "AIGC", "科技"].includes(t)) },
  { key: "新能源", match: (q: Question) => q.tags.some((t) => ["新能源", "ESG", "碳中和"].includes(t)) },
  { key: "金融", match: (q: Question) => q.category === "财务会计" || q.tags.some((t) => ["金融", "风控", "投资"].includes(t)) },
];

export default function QuestionBankPage() {
  const router = useRouter();
  const startInterview = useInterviewStore((s) => s.startInterview);

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("全部");
  const [activeTopic, setActiveTopic] = useState<string>("全部专题");
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    setFavorites(getFavorites().map((q) => q.id));
  }, []);

  const toggleFavorite = (question: Question) => {
    toggleFavoriteUtil(question);
    setFavorites(getFavorites().map((q) => q.id));
  };

  const filteredQuestions = useMemo(() => {
    const topicMatcher = topics.find((t) => t.key === activeTopic)?.match || topics[0].match;
    return questionBank.filter((q) => {
      const matchCategory = activeCategory === "全部" || q.category === activeCategory;
      const matchTopic = topicMatcher(q);
      const matchSearch =
        q.title.toLowerCase().includes(search.toLowerCase()) ||
        q.content.toLowerCase().includes(search.toLowerCase()) ||
        q.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      return matchCategory && matchTopic && matchSearch;
    });
  }, [activeCategory, activeTopic, search]);

  const handlePractice = (question: Question) => {
    const config: InterviewConfig = {
      jobTitle: question.category,
      identity: "社招",
      interviewType: "专业面试",
      difficulty: question.difficulty,
    };
    startInterview(config);
    router.push("/interview");
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Header />
      <main className="pt-16 lg:pl-60">
        <div className="mx-auto max-w-7xl p-4 pb-24 sm:p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
              面试题库
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              浏览、收藏和练习各岗位的精选面试题
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="搜索题目、标签或关键词…"
                className="w-full rounded-2xl border border-input bg-card py-3 pl-12 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-4 flex flex-wrap gap-2"
          >
            <button
              onClick={() => setActiveCategory("全部")}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-all",
                activeCategory === "全部"
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-card text-muted-foreground shadow-card hover:text-foreground"
              )}
            >
              全部
            </button>
            {categoryOrder.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-all",
                  activeCategory === category
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "bg-card text-muted-foreground shadow-card hover:text-foreground"
                )}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Topics */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="mb-6 flex flex-wrap items-center gap-2"
          >
            <Tag className="h-4 w-4 text-muted-foreground" />
            {topics.map((topic) => (
              <button
                key={topic.key}
                onClick={() => setActiveTopic(topic.key)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold transition-all",
                  activeTopic === topic.key
                    ? "bg-secondary text-primary"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                )}
              >
                {topic.key}
              </button>
            ))}
          </motion.div>

          {/* Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredQuestions.map((question, index) => (
              <QuestionCard
                key={question.id}
                question={question}
                isFavorite={favorites.includes(question.id)}
                onToggleFavorite={() => toggleFavorite(question)}
                onPractice={handlePractice}
                delay={index * 0.05}
              />
            ))}
          </div>

          {filteredQuestions.length === 0 && (
            <div className="mt-12 text-center">
              <p className="text-muted-foreground">未找到匹配的题目</p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("全部");
                }}
                className="mt-3 text-sm font-semibold text-primary"
              >
                清除筛选
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
