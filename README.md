# Coffee Date?

A playful romantic Next.js app that asks someone out for coffee with a runaway "No" button, animated celebration, date/time picker, and a cute final pickup reveal.

## Tech Stack

- Next.js 15 App Router
- TypeScript
- TailwindCSS
- Framer Motion
- date-fns
- react-day-picker
- lucide-react
- canvas-confetti

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
npm start
```

## Deploy To Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Keep the default Next.js settings.
4. Deploy.

Vercel will run `npm install` and `npm run build` automatically.

## Notes

- All app behavior is frontend-only React state.
- The final screen subtracts one hour from the selected date/time with `date-fns`.
- The "No" button randomizes within viewport bounds and also reacts to nearby pointer movement for mobile-friendly escape behavior.
