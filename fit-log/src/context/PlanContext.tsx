"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Workout } from "@/types/workout";

interface PlanContextType {
  todayPlan: Workout[];
  savedWorkouts: Workout[];
  completedIds: number[];
  isLoaded: boolean;

  addToPlan: (workout: Workout) => "added" | "duplicate" | "limit";
  saveWorkout: (workout: Workout) => "saved" | "duplicate";
  removeFromPlan: (id: number) => void;
  removeSaved: (id: number) => void;
  toggleDone: (id: number) => void;
}

const PlanContext = createContext<PlanContextType | undefined>(undefined);

export function PlanProvider({ children }: { children: ReactNode }) {
  const [todayPlan, setTodayPlan] = useState<Workout[]>([]);
  const [savedWorkouts, setSavedWorkouts] = useState<Workout[]>([]);
  const [completedIds, setCompletedIds] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedPlan = localStorage.getItem("fitlog-plan");
        const savedList = localStorage.getItem("fitlog-saved");
        const completedList = localStorage.getItem("fitlog-completed");

        if (savedPlan) setTodayPlan(JSON.parse(savedPlan));
        if (savedList) setSavedWorkouts(JSON.parse(savedList));
        if (completedList) setCompletedIds(JSON.parse(completedList));
      } catch {
        console.error("Failed to load FitLog data.");
      } finally {
        setIsLoaded(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem("fitlog-plan", JSON.stringify(todayPlan));
    localStorage.setItem("fitlog-saved", JSON.stringify(savedWorkouts));
    localStorage.setItem("fitlog-completed", JSON.stringify(completedIds));
  }, [todayPlan, savedWorkouts, completedIds, isLoaded]);

  const addToPlan = (workout: Workout) => {
    if (todayPlan.some((item) => item.id === workout.id)) {
      return "duplicate";
    }

    if (todayPlan.length >= 5) {
      return "limit";
    }

    setTodayPlan((previous) => [...previous, workout]);
    return "added";
  };

  const saveWorkout = (workout: Workout) => {
    if (savedWorkouts.some((item) => item.id === workout.id)) {
      return "duplicate";
    }

    setSavedWorkouts((previous) => [...previous, workout]);
    return "saved";
  };

  const removeFromPlan = (id: number) => {
    setTodayPlan((previous) => previous.filter((item) => item.id !== id));
    setCompletedIds((previous) => previous.filter((item) => item !== id));
  };

  const removeSaved = (id: number) => {
    setSavedWorkouts((previous) => previous.filter((item) => item.id !== id));
  };

  const toggleDone = (id: number) => {
    setCompletedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <PlanContext.Provider
      value={{
        todayPlan,
        savedWorkouts,
        completedIds,
        isLoaded,
        addToPlan,
        saveWorkout,
        removeFromPlan,
        removeSaved,
        toggleDone,
      }}
    >
      {children}
    </PlanContext.Provider>
  );
}

export function usePlan() {
  const context = useContext(PlanContext);

  if (!context) {
    throw new Error("usePlan must be used inside PlanProvider");
  }

  return context;
}