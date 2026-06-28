import { create } from "zustand";
import {
  InterviewConfig,
  InterviewSession,
  Report,
  Question,
  Answer,
} from "@/types";
import {
  generateQuestions,
  generateReport,
  generateQuestionFollowUp,
} from "@/utils/interviewEngine";
import { saveReport } from "@/utils/storage";

interface InterviewState {
  session: InterviewSession | null;
  currentReport: Report | null;
  isGenerating: boolean;
  isStarting: boolean;

  startInterview: (config: InterviewConfig) => Promise<void>;
  submitAnswer: (content: string) => void;
  submitFollowUpAnswer: (content: string) => void;
  finishInterview: () => Promise<Report | null>;
  resetSession: () => void;
  setCurrentReport: (report: Report | null) => void;
  getCurrentQuestion: () => Question | null;
  generateFollowUp: () => Promise<void>;
}

export const useInterviewStore = create<InterviewState>((set, get) => ({
  session: null,
  currentReport: null,
  isGenerating: false,
  isStarting: false,

  startInterview: async (config) => {
    set({ isStarting: true });
    const questions = await generateQuestions(config);
    set({
      session: {
        config,
        questions,
        answers: [],
        currentIndex: 0,
        pendingFollowUp: null,
        isGeneratingFollowUp: false,
      },
      currentReport: null,
      isGenerating: false,
      isStarting: false,
    });
  },

  submitAnswer: (content) => {
    const { session } = get();
    if (!session) return;

    const question = session.questions[session.currentIndex];
    const answer: Answer = { questionId: question.id, content };
    const answers = [...session.answers, answer];

    set({
      session: {
        ...session,
        answers,
      },
    });
  },

  submitFollowUpAnswer: (content) => {
    const { session } = get();
    if (!session || !session.pendingFollowUp) return;

    const answers = session.answers.map((a) =>
      a.questionId === session.pendingFollowUp!.questionId
        ? { ...a, followUps: [...(a.followUps || []), content] }
        : a
    );

    set({
      session: {
        ...session,
        answers,
        pendingFollowUp: null,
        currentIndex: session.currentIndex + 1,
      },
    });
  },

  generateFollowUp: async () => {
    const { session } = get();
    if (!session) return;

    const question = session.questions[session.currentIndex];
    const answer = session.answers[session.answers.length - 1];
    if (!question || !answer || question.id !== answer.questionId) return;

    set({
      session: { ...session, isGeneratingFollowUp: true },
    });

    const followUp = await generateQuestionFollowUp(
      session.config,
      question,
      answer
    );

    if (followUp) {
      set({
        session: {
          ...session,
          pendingFollowUp: {
            questionId: question.id,
            content: followUp,
          },
          isGeneratingFollowUp: false,
        },
      });
    } else {
      set({
        session: {
          ...session,
          pendingFollowUp: null,
          currentIndex: session.currentIndex + 1,
          isGeneratingFollowUp: false,
        },
      });
    }
  },

  finishInterview: async () => {
    const { session } = get();
    if (!session) return null;

    set({ isGenerating: true });
    const report = await generateReport(session.config, session.questions, session.answers);
    saveReport(report);

    set({ currentReport: report, session: null, isGenerating: false });
    return report;
  },

  resetSession: () => {
    set({ session: null, currentReport: null, isGenerating: false, isStarting: false });
  },

  setCurrentReport: (report) => set({ currentReport: report }),

  getCurrentQuestion: () => {
    const { session } = get();
    if (!session) return null;
    return session.questions[session.currentIndex] || null;
  },
}));
