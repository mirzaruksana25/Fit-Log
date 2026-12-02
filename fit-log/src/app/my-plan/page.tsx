"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "react-toastify";
import { usePlan } from "@/context/PlanContext";
import type { Workout } from "@/types/workout";

type ActiveTab = "today" | "saved";
type SortOption = "duration" | "calories" | "rating";

function ClockIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function FlameIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C9 7 5 9 5 15a7 7 0 0 0 14 0c0-4-2-7-4-10 0 4-2 5-3 6 0-3-1-6 0-9Z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function WorkoutRow({
  workout,
  completed,
  showDoneButton,
  onRemove,
  onToggleDone,
}: {
  workout: Workout;
  completed: boolean;
  showDoneButton: boolean;
  onRemove: () => void;
  onToggleDone: () => void;
}) {
  return (
    <article className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-accent/40 sm:flex-row sm:items-center sm:gap-4">
      <Link
        href={`/workout/${workout.id}`}
        aria-label={`View ${workout.name} details`}
        className="relative h-44 w-full shrink-0 overflow-hidden rounded-xl bg-background sm:h-20 sm:w-36"
      >
        <Image
          src={workout.image}
          alt={workout.name}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, 144px"
          className="object-cover"
        />
      </Link>

      <div className="min-w-0 flex-1">
        <Link
          href={`/workout/${workout.id}`}
          className="inline-block"
        >
          <h3 className="font-display text-lg font-bold uppercase leading-tight text-white transition-colors hover:text-accent">
            {workout.name}
          </h3>
        </Link>

        <p className="mt-1 text-xs text-muted">
          {workout.equipment}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted">
          <span className="flex items-center gap-1">
            <span className="text-accent">
              <ClockIcon />
            </span>
            {workout.duration} min
          </span>

          <span className="flex items-center gap-1">
            <span className="text-accent">
              <FlameIcon />
            </span>
            {workout.caloriesBurned} kcal
          </span>

          <span className="flex items-center gap-1">
            <span className="text-accent">
              <StarIcon />
            </span>
            {workout.rating}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
        <Link
          href={`/workout/${workout.id}`}
          className="rounded-full border border-[#41434c] px-4 py-2 text-center text-xs font-medium text-white transition-colors hover:border-accent hover:text-accent"
        >
          View Details
        </Link>

        {showDoneButton && (
          <button
            type="button"
            onClick={onToggleDone}
            className={`flex items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
              completed
                ? "border border-accent bg-transparent text-accent hover:bg-accent hover:text-black"
                : "bg-accent text-black hover:bg-white"
            }`}
          >
            <CheckIcon />
            {completed ? "Completed" : "Mark as Done"}
          </button>
        )}

        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${workout.name}`}
          className="flex h-9 w-9 items-center justify-center rounded-full text-lg text-muted transition-colors hover:bg-red-500/10 hover:text-red-400"
        >
          ×
        </button>
      </div>
    </article>
  );
}

function EmptyState() {
  return (
    <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-border px-5 py-12 text-center">
      <h2 className="font-display text-xl font-bold uppercase tracking-wide text-white">
        NOTHING HERE YET
      </h2>

      <p className="mt-2 text-xs leading-6 text-muted sm:text-sm">
        Browse the library and add a lift to get today moving.
      </p>

      <Link
        href="/#library"
        className="mt-5 rounded-full bg-accent px-6 py-3 text-xs font-bold text-black shadow-[0_0_20px_rgba(204,255,0,0.12)] transition-transform hover:scale-105"
      >
        Go to workouts
      </Link>
    </div>
  );
}

export default function MyPlanPage() {
  const {
    todayPlan,
    savedWorkouts,
    completedIds,
    isLoaded,
    removeFromPlan,
    removeSaved,
    toggleDone,
  } = usePlan();

  const [activeTab, setActiveTab] = useState<ActiveTab>("today");
  const [sortBy, setSortBy] = useState<SortOption>("duration");

  const totalMinutes = todayPlan.reduce(
    (total, workout) => total + workout.duration,
    0
  );

  const totalCalories = todayPlan.reduce(
    (total, workout) => total + workout.caloriesBurned,
    0
  );

  const activeWorkouts = useMemo(() => {
    const workouts =
      activeTab === "today" ? [...todayPlan] : [...savedWorkouts];

    return workouts.sort((first, second) => {
      if (sortBy === "duration") {
        return first.duration - second.duration;
      }

      if (sortBy === "calories") {
        return first.caloriesBurned - second.caloriesBurned;
      }

      return first.rating - second.rating;
    });
  }, [activeTab, todayPlan, savedWorkouts, sortBy]);

  const handleRemove = (workout: Workout) => {
    if (activeTab === "today") {
      removeFromPlan(workout.id);
      toast.success("Workout removed from your plan.");
    } else {
      removeSaved(workout.id);
      toast.success("Workout removed from saved list.");
    }
  };

  const handleToggleDone = (workout: Workout) => {
    const isCompleted = completedIds.includes(workout.id);

    toggleDone(workout.id);

    toast.success(
      isCompleted
        ? "Workout marked as not completed."
        : "Workout marked as completed!"
    );
  };

  if (!isLoaded) {
    return (
      <main className="mx-auto min-h-screen max-w-[1440px] px-5 py-10 md:px-10">
        <div
          className="flex flex-col items-center justify-center gap-5 py-16"
          role="status"
          aria-live="polite"
        >
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-border border-t-accent" />

          <p className="text-sm font-medium text-muted">
            Loading workouts…
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-[calc(100vh-140px)] max-w-[1440px] px-5 pb-10 pt-10 md:px-10 md:pt-10">
      <section>
        <h1 className="font-display text-3xl font-bold uppercase leading-tight text-white md:text-4xl">
          MY PLAN
        </h1>

        <p className="mt-1 text-sm text-muted">
          Cap of five lifts for today. Finish them, then load more.
        </p>
      </section>

      <section className="mt-6 grid grid-cols-1 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="px-6 py-6">
          <p className="text-xs text-muted">Exercises</p>
          <p className="mt-1 font-display text-4xl font-bold text-accent">
            {todayPlan.length}
          </p>
        </div>

        <div className="px-6 py-6">
          <p className="text-xs text-muted">Minutes</p>
          <p className="mt-1 font-display text-4xl font-bold text-white">
            {totalMinutes}
          </p>
        </div>

        <div className="px-6 py-6">
          <p className="text-xs text-muted">Calories</p>
          <p className="mt-1 font-display text-4xl font-bold text-white">
            {totalCalories}
          </p>
        </div>
      </section>

      <section className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex rounded-xl border border-border bg-card p-1">
          <button
            type="button"
            onClick={() => setActiveTab("today")}
            className={`min-w-[108px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              activeTab === "today"
                ? "bg-[#252831] text-white shadow-sm"
                : "text-muted hover:text-white"
            }`}
          >
            Today&apos;s Plan
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("saved")}
            className={`min-w-[108px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              activeTab === "saved"
                ? "bg-[#252831] text-white shadow-sm"
                : "text-muted hover:text-white"
            }`}
          >
            Saved
          </button>
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="workout-sort"
            className="text-xs text-muted"
          >
            Sort By
          </label>

          <select
            id="workout-sort"
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value as SortOption)
            }
            className="cursor-pointer rounded-xl border border-border bg-card px-3 py-2.5 text-xs text-white outline-none transition-colors focus:border-accent"
          >
            <option value="duration">Duration</option>
            <option value="calories">Calories</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </section>

      <section className="mt-6 space-y-4">
        {activeWorkouts.length === 0 ? (
          <EmptyState />
        ) : (
          activeWorkouts.map((workout) => (
            <WorkoutRow
              key={workout.id}
              workout={workout}
              completed={completedIds.includes(workout.id)}
              showDoneButton={activeTab === "today"}
              onRemove={() => handleRemove(workout)}
              onToggleDone={() => handleToggleDone(workout)}
            />
          ))
        )}
      </section>
    </main>
  );
}