This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

### AI Coach

Set `GROQ_API_KEY` in `.env.local` for development and in your hosting environment for production. Restart or redeploy after setting it. Create the key at [Groq](https://console.groq.com/keys). All four tools use the `qwen/qwen3.8-27b` model on Groq. Use a Groq Free Plan account for free, rate-limited access.

Sign in and open **AI Coach** in the sidebar. Ask a follow-up question in **Personal coach**, upload a meal photo in **Food scanner**, compare your latest seven logged calendar days with the preceding seven in **Weekly review**, or choose your schedule and equipment in **Workout planner**. Review the estimated portion and nutrients before saving a scan to the meal log.

Coaching requests send relevant logs to the hosted model. Food scans send the resized photo and portion note.

### Install FitTrack

Open the HTTPS deployment and choose Install app in Chrome or Edge, or Share ? Add to Home Screen in iOS Safari. Tracking and coaching require a connection.

### Database

Set `DATABASE_URL` to your MySQL connection URL in the server environment. The deployed app needs a reachable database with the FitTrack migrations applied. Run `npx prisma migrate deploy` against that database during deployment.

### Run the app

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
