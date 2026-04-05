import { create } from "zustand";

export interface TripAnswers {
  destination: string;
  origin: string;
  startDate: string;
  endDate: string;
  nights: number;
  travelers: string;
  travelersCount?: number;
  hasKids?: boolean;
  kidsAges?: string;
  budget: "budget" | "comfort" | "premium";
  pace: number; // 1-5
  interests: string[];
  accommodation: string;
}

export interface ItineraryActivity {
  id: string;
  time_of_day: "morning" | "afternoon" | "evening";
  name: string;
  description: string;
  duration_hours: number;
  cost_estimate: string;
  location: string;
  category: string;
}

export interface ItineraryDay {
  day: number;
  date: string;
  activities: ItineraryActivity[];
}

interface TripStore {
  answers: Partial<TripAnswers>;
  itinerary: ItineraryDay[];
  isGenerating: boolean;
  planeTrigger: boolean;
  setAnswers: (a: Partial<TripAnswers>) => void;
  setItinerary: (days: ItineraryDay[]) => void;
  setIsGenerating: (v: boolean) => void;
  triggerPlane: () => void;
  resetPlane: () => void;
}

export const useTripStore = create<TripStore>((set) => ({
  answers: {},
  itinerary: [],
  isGenerating: false,
  planeTrigger: false,
  setAnswers: (a) => set((s) => ({ answers: { ...s.answers, ...a } })),
  setItinerary: (days) => set({ itinerary: days }),
  setIsGenerating: (v) => set({ isGenerating: v }),
  triggerPlane: () => set({ planeTrigger: true }),
  resetPlane: () => set({ planeTrigger: false }),
}));
