import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-5 py-6 sm:flex-row md:px-10">
        <Link
          href="/"
          aria-label="FitLog Home"
          className="flex items-center gap-2"
        >
          <Image
            src="/logo.png"
            alt="FitLog Logo"
            width={30}
            height={30}
            className="h-7 w-7 object-contain"
          />

          <span className="font-display text-xl font-bold tracking-tight text-white">
            FIT<span className="text-accent">LOG</span>
          </span>
        </Link>

        <p className="text-center text-xs text-muted">
          ©️ 2026 FitLog — Workout Library. Train hard, log honest.
        </p>
      </div>
    </footer>
  );
}