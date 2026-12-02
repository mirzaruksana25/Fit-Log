# FitLog â€” Workout Library

FitLog is a responsive workout library application built with Next.js, React, and TypeScript. Users can explore workouts, view detailed exercise information, create a daily workout plan, track completed workouts, and save exercises for later.

## Features

1. **Workout Library:** Browse 12 workouts with exercise images, muscle groups, equipment, duration, calories, and ratings.
2. **Workout Details:** View detailed workout information, including descriptions, muscle groups, equipment, difficulty, sets, reps, duration, calories, ratings, and instructions.
3. **Today's Plan:** Add workouts to a daily plan with a maximum limit of five exercises.
4. **Saved Workouts:** Save exercises for later and manage the saved list.
5. **Workout Tracking:** Mark exercises as completed and remove them from your plan.
6. **Plan Summary:** View total exercises, estimated workout duration, and calories.
7. **Sorting:** Sort workouts by duration, calories, or rating.
8. **Local Storage:** Preserve today's plan, saved workouts, and completion status after refreshing the browser.
9. **Responsive Design:** Designed for mobile, tablet, and desktop screens.
10. **Notifications:** Receive toast notifications when adding, saving, completing, or removing workouts.
11. **Loading and Error Handling:** Includes loading states and a custom 404 page for unavailable routes.

## Technologies Used

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Context API
- React Toastify
- Lucide React
- Local Storage
- REST API

## API

FitLog uses the following workout API:

- **All Workouts:** `https://api.api-store.workers.dev/api/fitlog`
- **Single Workout:** `https://api.api-store.workers.dev/api/fitlog/:id`

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/mirzaruksana25/Fit-Log.git
```

### 2. Navigate to the project directory

```bash
cd fit-log
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Routes

| Route | Description |
|---|---|
| `/` | Workout Library |
| `/workout/[id]` | Workout Details |
| `/my-plan` | Today's Plan and Saved Workouts |

## Production Build

To create an optimized production build, run:

```bash
npm run build
```

## Deployment

The application can be deployed on [Vercel](https://vercel.com/).

After connecting the GitHub repository to Vercel, deploy the project and use the generated live URL to access FitLog.

---

Â© 2026 FitLog â€” Workout Library. Train hard, log honest.
