import { Report, UserStats } from "@/types";
import { sampleHistoryReports } from "@/data/mockData";

const HISTORY_KEY = "interview-bot-history";
const FIRST_VISIT_KEY = "interview-bot-visited";

export function getHistoryReports(): Report[] {
  if (typeof window === "undefined") return sampleHistoryReports;

  const hasVisited = localStorage.getItem(FIRST_VISIT_KEY);
  const stored = localStorage.getItem(HISTORY_KEY);

  if (!hasVisited) {
    localStorage.setItem(FIRST_VISIT_KEY, "true");
    localStorage.setItem(HISTORY_KEY, JSON.stringify(sampleHistoryReports));
    return sampleHistoryReports;
  }

  if (!stored) return [];
  try {
    return JSON.parse(stored) as Report[];
  } catch {
    return [];
  }
}

export function saveReport(report: Report): void {
  if (typeof window === "undefined") return;
  const reports = getHistoryReports();
  reports.unshift(report);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(reports));
}

export function deleteReport(id: string): void {
  if (typeof window === "undefined") return;
  const reports = getHistoryReports().filter((r) => r.id !== id);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(reports));
}

export function clearHistory(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(HISTORY_KEY);
}

export function computeUserStats(): UserStats {
  const reports = typeof window !== "undefined" ? getHistoryReports() : sampleHistoryReports;

  if (reports.length === 0) {
    return {
      totalPractices: 0,
      totalAnswers: 0,
      averageScore: 0,
      highestScore: 0,
      latestScore: 0,
      growthCurve: [],
    };
  }

  const scores = reports.map((r) => r.totalScore);
  const totalPractices = reports.length;
  const totalAnswers = reports.reduce((sum, r) => sum + r.answers.length, 0);
  const averageScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  const highestScore = Math.max(...scores);
  const latestScore = reports[0].totalScore;

  const growthCurve = reports
    .slice(0, 7)
    .reverse()
    .map((r, index) => ({
      label: `第${index + 1}次`,
      score: r.totalScore,
    }));

  return {
    totalPractices,
    totalAnswers,
    averageScore,
    highestScore,
    latestScore,
    growthCurve,
  };
}
