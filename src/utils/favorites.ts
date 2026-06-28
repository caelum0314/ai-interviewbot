import { Question } from "@/types";

const FAVORITES_KEY = "interview-bot:favorites";
const WEAK_KEY = "interview-bot:weak";

export interface FavoriteQuestion {
  id: string;
  title: string;
  content: string;
  tags: string[];
  difficulty: string;
  category: string;
  addedAt: string;
}

function toFavorite(q: Question): FavoriteQuestion {
  return {
    id: q.id,
    title: q.title,
    content: q.content,
    tags: q.tags,
    difficulty: q.difficulty,
    category: q.category,
    addedAt: new Date().toISOString(),
  };
}

function read(key: string): FavoriteQuestion[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as FavoriteQuestion[]) : [];
  } catch {
    return [];
  }
}

function write(key: string, items: FavoriteQuestion[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(items));
}

export function getFavorites(): FavoriteQuestion[] {
  return read(FAVORITES_KEY);
}

export function isFavorite(id: string): boolean {
  return getFavorites().some((q) => q.id === id);
}

export function toggleFavorite(question: Question): boolean {
  const items = getFavorites();
  const exists = items.some((q) => q.id === question.id);
  const next = exists ? items.filter((q) => q.id !== question.id) : [toFavorite(question), ...items];
  write(FAVORITES_KEY, next);
  return !exists;
}

export function getWeakQuestions(): FavoriteQuestion[] {
  return read(WEAK_KEY);
}

export function isWeak(id: string): boolean {
  return getWeakQuestions().some((q) => q.id === id);
}

export function toggleWeak(question: Question): boolean {
  const items = getWeakQuestions();
  const exists = items.some((q) => q.id === question.id);
  const next = exists ? items.filter((q) => q.id !== question.id) : [toFavorite(question), ...items];
  write(WEAK_KEY, next);
  return !exists;
}
