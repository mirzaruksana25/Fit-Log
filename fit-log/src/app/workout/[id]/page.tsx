import Image from "next/image";
import { notFound } from "next/navigation";
import { getWorkoutById } from "@/lib/api";
import WorkoutActions from "@/components/WorkoutActions";

interface WorkoutDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function WorkoutDetailsPage({
  params,
}: WorkoutDetailsPageProps) {
  const { id } = await params;
  const workoutId = Number(id);

  if (!Number.isInteger(workoutId) || workoutId <= 0) {
    notFound();
  }

  let workout;

  try {
    workout = await getWorkoutById(workoutId);
  } catch {
    notFound();
  }

  if (!workout || workout.id !== workoutId) {
    notFound();
  }

  const details = [
    { label: "EQUIPMENT", value: workout.equipment },
    { label: "DIFFICULTY", value: workout.difficulty },
    { label: "SETS", value: workout.sets },
    { label: "REPS", value: workout.reps },
    { label: "DURATION", value: `${workout.duration} min` },
    { label: "CALORIES", value: `${workout.caloriesBurned} kcal` },
    { label: "RATING", value: workout.rating },
  ];

  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6 lg:px-8 lg:py-12">
      <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Workout Image */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border bg-card">
          <Image
            src={workout.image}
            alt={workout.name}
            fill
            unoptimized
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Workout Information */}
        <div className="flex min-w-0 flex-col">
          <h1 className="font-display text-3xl font-bold uppercase leading-tight sm:text-4xl lg:text-[40px]">
            {workout.name}
          </h1>

          <p className="mt-3 text-base leading-6 text-muted">
            {workout.description}
          </p>

          {/* Muscle Groups */}
          <div className="mt-5 flex flex-wrap gap-3">
            {workout.muscleGroups.map((muscle) => (
              <span
                key={muscle}
                className="rounded-full bg-accent px-4 py-1 text-sm font-semibold text-black"
              >
                {muscle}
              </span>
            ))}
          </div>

          {/* Workout Stats */}
          <div className="mt-7 overflow-hidden rounded-2xl border border-border bg-card">
            {details.map((item, index) => (
              <div
                key={item.label}
                className={`flex min-h-[49px] items-center justify-between gap-4 px-5 py-3 ${
                  index !== details.length - 1
                    ? "border-b border-border"
                    : ""
                }`}
              >
                <span className="text-xs font-bold tracking-wide text-muted">
                  {item.label}
                </span>

                <span className="text-right text-sm font-medium text-foreground">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          {/* Instructions */}
          <section className="mt-8">
            <h2 className="text-base font-bold tracking-wide text-foreground">
              INSTRUCTIONS
            </h2>

            <ol className="mt-4 space-y-4">
              {workout.instructions.map((instruction, index) => (
                <li
                  key={index}
                  className="flex gap-2 text-sm leading-6 text-muted"
                >
                  <span className="shrink-0">{index + 1}.</span>
                  <span>{instruction}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Action Buttons */}
          <div className="mt-8">
            <WorkoutActions workout={workout} />
          </div>
        </div>
      </div>
    </main>
  );
}