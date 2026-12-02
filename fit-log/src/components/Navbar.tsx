"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { usePlan } from "@/context/PlanContext";

function BookmarkIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 4h12v17l-6-4-6 4z" />
    </svg>
  );
}

function FitLogLogo() {
  return (
    <Link
      href="/"
      aria-label="FitLog Home"
      className="flex items-center gap-2"
    >
      <Image
        src="/logo.png"
        alt="FitLog Logo"
        width={36}
        height={36}
        priority
        className="h-9 w-9 object-contain"
      />

      <span className="font-display text-2xl font-bold tracking-tight text-white">
        FIT<span className="text-accent">LOG</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { todayPlan, savedWorkouts } = usePlan();
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";
  const isMyPlan = pathname === "/my-plan";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 md:px-10">
        <FitLogLogo />

        <div className="hidden items-center gap-10 md:flex">
          <Link
            href="/"
            className={`text-sm font-semibold transition-colors ${
              isHome ? "text-accent" : "text-muted hover:text-white"
            }`}
          >
            WORKOUT
          </Link>

          <Link
            href="/my-plan"
            className={`text-sm font-semibold transition-colors ${
              isMyPlan ? "text-accent" : "text-muted hover:text-white"
            }`}
          >
            MY PLAN
          </Link>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <Link
            href="/my-plan"
            className="flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold text-black transition-transform hover:scale-105"
          >
            PLAN
            <span className="rounded-full bg-black/15 px-2 py-0.5">
              {todayPlan.length}
            </span>
          </Link>

          <Link
            href="/my-plan"
            className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-xs font-bold text-white transition-colors hover:border-accent hover:text-accent"
          >
            <BookmarkIcon />
            SAVED
            <span className="rounded-full bg-white/10 px-2 py-0.5">
              {savedWorkouts.length}
            </span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          className="text-white md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <span className="text-2xl">✕</span>
          ) : (
            <span className="text-2xl">☰</span>
          )}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-border bg-background px-5 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className={isHome ? "font-bold text-accent" : "text-white"}
            >
              WORKOUT
            </Link>

            <Link
              href="/my-plan"
              onClick={() => setMenuOpen(false)}
              className={isMyPlan ? "font-bold text-accent" : "text-white"}
            >
              MY PLAN
            </Link>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/my-plan"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-bold text-black"
              >
                PLAN
                <span className="rounded-full bg-black/15 px-2 py-0.5">
                  {todayPlan.length}
                </span>
              </Link>

              <Link
                href="/my-plan"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-bold text-white"
              >
                <BookmarkIcon />
                SAVED
                <span className="rounded-full bg-white/10 px-2 py-0.5">
                  {savedWorkouts.length}
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}