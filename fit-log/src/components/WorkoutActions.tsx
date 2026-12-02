"use client";

import { toast } from "react-toastify";
import { usePlan } from "@/context/PlanContext";
import type { Workout } from "@/types/workout";

export default function WorkoutActions({
  workout,
}: {
  workout: Workout;
}) {
  const { addToPlan, saveWorkout } = usePlan();

  const handleAddToPlan = () => {
    const result = addToPlan(workout);

    if (result === "added") {
      toast.success("Workout added to today's plan!");
    } else if (result === "duplicate") {
      toast.info("This workout is already in your plan.");
    } else {
      toast.warning("You can add a maximum of 5 workouts.");
    }
  };

  const handleSave = () => {
    const result = saveWorkout(workout);

    if (result === "saved") {
      toast.success("Workout saved for later!");
    } else {
      toast.info("This workout is already saved.");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={handleAddToPlan}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-bold text-black transition-colors hover:bg-accent/90"
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18M12 13v5M9.5 15.5h5" />
        </svg>
        Add to today&apos;s plan
      </button>

      <button
        type="button"
        onClick={handleSave}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-transparent px-5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 4h12v17l-6-4-6 4z" />
        </svg>
        Save for later
      </button>
    </div>
  );
}