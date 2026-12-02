import Image from "next/image";
import Link from "next/link";
import { getWorkouts } from "@/lib/api";

function ClockIcon() {
  return (
    <svg
      aria-hidden="true"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function FlameIcon() {
  return (
    <svg
      aria-hidden="true"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22c4.4 0 7-3.1 7-7 0-3-1.8-5.5-4-7-0.1 2-1.2 3.2-2 3.5C13 7 10 3 7 2c.5 4-3 7-3 12 0 4.5 3.1 8 8 8Z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      aria-hidden="true"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

export default async function Home() {
  let workouts;

  try {
    workouts = await getWorkouts();
  } catch {
    return (
      <main className="flex min-h-[60vh] items-center justify-center px-5 text-center">
        <div>
          <h1 className="font-display text-3xl font-bold">
            UNABLE TO LOAD WORKOUTS
          </h1>
          <p className="mt-3 text-sm text-muted">
            Please refresh the page and try again.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-white">
      <section className="mx-auto max-w-[1440px] px-5 pt-8 md:px-10">
        <div className="grid min-h-[290px] items-center gap-6 overflow-hidden rounded-xl border border-border bg-card px-7 py-10 md:grid-cols-[1.3fr_0.7fr] md:px-12 lg:px-14">
          <div className="relative z-10">
            <p className="mb-5 text-xs font-bold tracking-widest text-accent">
              WORKOUT LIBRARY
            </p>

            <h1 className="max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
              TRAIN WITH INTENT. LOG
              <br />
              EVERY SET.
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-6 text-muted">
              FitLog is a dark, no-nonsense gym companion: pick a lift,
              lock it into today&apos;s plan, and watch the week&apos;s
              work add up.
            </p>

            <a
              href="#library"
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-xs font-bold text-black transition-transform hover:scale-105"
            >
              BROWSE WORKOUTS
              <ArrowIcon />
            </a>
          </div>

          <div className="relative mx-auto h-[210px] w-full max-w-[330px] md:h-[260px] lg:h-[280px]">
            <Image
              src="/banner.png"
              alt="FitLog workout illustration"
              fill
              priority
              unoptimized
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      <section
        id="library"
        className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16"
      >
        <div className="mb-6">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            THE LIBRARY
          </h2>

          <p className="mt-1 text-xs text-muted">
            Twelve lifts covering every major muscle group.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {workouts.map((workout) => (
            <Link
              key={workout.id}
              href={`/workout/${workout.id}`}
              className="group overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50"
            >
              <div className="relative h-44 overflow-hidden sm:h-40">
                <Image
                  src={workout.image}
                  alt={workout.name}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-4">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {workout.muscleGroups.map((group) => (
                    <span
                      key={group}
                      className="rounded-full bg-accent px-2.5 py-1 text-[9px] font-bold uppercase text-black"
                    >
                      {group}
                    </span>
                  ))}
                </div>

                <h3 className="font-display text-base font-bold uppercase transition-colors group-hover:text-accent">
                  {workout.name}
                </h3>

                <p className="mt-1 text-xs text-muted">
                  {workout.equipment}
                </p>

                <div className="mt-4 flex items-center gap-3 border-t border-border pt-3 text-[10px] text-muted">
                  <span className="flex items-center gap-1">
                    <ClockIcon />
                    {workout.duration} min
                  </span>

                  <span className="flex items-center gap-1">
                    <FlameIcon />
                    {workout.caloriesBurned} kcal
                  </span>

                  <span className="flex items-center gap-1">
                    <StarIcon />
                    <span className="text-accent">{workout.rating}</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}