import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-background px-4 text-center">
      <p className="font-display text-8xl font-bold text-accent">
        404
      </p>

      <h1 className="mt-4 font-display text-3xl font-bold uppercase text-foreground">
        PAGE NOT FOUND
      </h1>

      <p className="mt-3 max-w-md text-sm leading-6 text-muted">
        Sorry, the page you are looking for does not exist or may have been moved.
      </p>

      <Link
        href="/"
        className="mt-7 inline-flex h-11 items-center justify-center rounded-lg bg-accent px-7 text-sm font-bold text-black transition-colors hover:bg-accent/90"
      >
        BACK TO WORKOUTS
      </Link>
    </main>
  );
}