export default function Loading() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-14 w-14">
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-border border-t-accent" />
        </div>

        <div className="text-center">
          <h2 className="font-display text-2xl font-bold tracking-wider text-foreground">
            LOADING WORKOUTS
          </h2>
          <p className="mt-2 text-sm text-muted">
            Getting everything ready for your next workout...
          </p>
        </div>
      </div>
    </main>
  );
}