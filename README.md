# MentorLagbe

A smart tuition and mentorship platform that connects students with verified tutors. Tutors post tuition batches, admins approve them, students apply, and both sides can upgrade to a Pro plan with Stripe.

[![Architecture diagram](https://gitdiagram.com/diagram-badge.svg)](https://gitdiagram.com/souravo2/ass-09-mentorlagbe-frontend?utm_source=readme&utm_medium=badge)

## Purpose

Students and parents struggle to find verified tutors by subject, class level, mode and budget, and tutors lack one place to show their batches and manage applicants. MentorLagbe solves both in one role-based system with three roles: **Student**, **Tutor** and **Admin**.

## Live Links

- **Live site:** https://ass-09-mentorlagbe.vercel.app
- **Client repository:** https://github.com/souravO2/ass-09-mentorlagbe-frontend
- **Server repository:** https://github.com/souravO2/ass-09-mentorlagbe-backend

## Project Structure
[![Architecture diagram of souravo2/ass-09-mentorlagbe-frontend](https://gitdiagram.com/souravo2/ass-09-mentorlagbe-frontend/diagram.png)](https://gitdiagram.com/souravo2/ass-09-mentorlagbe-frontend?utm_source=readme&utm_medium=picture)

## Test Accounts

| Role    | Email             | Password          |
| ------- | ----------------- | ----------------- |
| Admin   | admin@gmail.com   | Admin@gmail.com   |
| Tutor   | tutor@gmail.com   | Tutor@gmail.com   |
| Student | student@gmail.com | Student@gmail.com |

Stripe test card: `4242 4242 4242 4242`, any future expiry date, any CVC.

## Key Features

**Public**

- Landing page with a hero, latest approved tuitions, how it works, and pricing
- Browse Tuitions with server-side search (title or subject), filters (subject, class level, mode) and pagination
- Tuition Details page with tutor summary and a student-only Apply form
- How It Works, Pricing, custom 404, error and loading pages

**Authentication and security**

- Sign up with a Student or Tutor role, sign in, and sign out with BetterAuth
- JWT-protected API with `verifyToken`, `verifyStudent`, `verifyTutor` and `verifyAdmin` middlewares
- All secrets kept in environment variables
- Logged-in users stay signed in when they reload a private route

**Student dashboard**

- Overview stats: total, accepted and pending applications, current plan
- My Applications with status badges and cancel while pending
- Free plan limit of 5 applications, unlimited on Pro
- Duplicate applications are blocked

**Tutor dashboard**

- Overview stats
- Post Tuition with banner upload through ImgBB (free plan: 2 posts, Pro: unlimited)
- My Tuitions with edit, delete and an Active / Closed toggle
- Applicants list with Accept and Reject

**Admin dashboard**

- Overview with platform statistics
- User management with role changes
- Tuition approvals with approve and reject
- Transactions list of all Stripe payments

**Payments**

- Stripe Checkout for the Pro plan: Student $10, Tutor $15
- Payment saved in the `payments` collection and the user upgraded to `pro` after Stripe confirms the payment (webhook and server-side verification)
- Payment success and cancel pages

## Tech Stack

| Area           | Technology                                     |
| -------------- | ---------------------------------------------- |
| Frontend       | Next.js (App Router), TypeScript, Tailwind CSS |
| UI             | shadcn/ui, Lucide icons, Sonner toasts         |
| Authentication | BetterAuth with the MongoDB adapter, JWT       |
| Backend        | Node.js, Express.js                            |
| Database       | MongoDB                                        |
| Payments       | Stripe Checkout and webhooks                   |
| Media          | ImgBB API                                      |

## Database Collections

| Collection     | Purpose                                            |
| -------------- | -------------------------------------------------- |
| `users`        | Accounts, role (`student`, `tutor`, `admin`), plan |
| `tuitions`     | Tuition posts with `approvalStatus` and `isActive` |
| `applications` | Student applications with a status                 |
| `payments`     | Stripe payment records                             |



## Design System

- **Colors:** ink `#111111`, blue `#3D3BF3`, lemon `#FFD93D`, coral `#FF5D43`, mint `#8DF0C2`, lilac `#C9B8FF`, sky `#9AD7FF`, paper `#F7F5FF`
- **Fonts:** Archivo (headings), DM Sans (body)
- **Style:** 2px black outlines, hard offset shadows, pill buttons

## npm Packages

**Client**
`next`, `react`, `react-dom`, `typescript`, `tailwindcss`, `better-auth`, `stripe`, `sonner`, `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge`, and the shadcn/ui Radix components (`@radix-ui/*`)

**Server**
`express`, `cors`, `dotenv`, `mongodb`, `stripe`, `jsonwebtoken`, `better-auth`


## Environment Variables

**Client `.env.local`**

```env
# Backend and frontend URLs
NEXT_PUBLIC_API_URL=http://localhost:5000

# MongoDB URI
MDB_URI=your MongoDB URI

# Random secret, generate with: openssl rand -base64 32
BETTER_AUTH_SECRET=your_random_secret
BETTER_AUTH_URL=http://localhost:3000

# Stripe dashboard > Developers > API keys (use test keys)
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxx

# Stripe dashboard > Product catalog (one-time prices: $10 and $15)
STRIPE_PRICE_STUDENT=price_xxxxxxxxxxxxxxxx
STRIPE_PRICE_TUTOR=price_xxxxxxxxxxxxxxxx

# Shared with the server, generate with: openssl rand -hex 32
INTERNAL_API_SECRET=your_random_hex_string

# Free key from https://api.imgbb.com
IMGBB_API_KEY=your_imgbb_key
```

**Server `.env`**

```env
PORT=5000

# MongoDB Atlas > Connect > Drivers
MDB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>

# Frontend URL, used for CORS and Stripe redirects
CLIENT_URL=http://localhost:3000

# Must match the client value if BetterAuth runs on both sides
BETTER_AUTH_SECRET=your_random_secret

# Random secret for signing JWTs
JWT_SECRET=your_random_jwt_secret

# Same Stripe test key as the client
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxx

# Stripe dashboard > Developers > Webhooks (or printed by `stripe listen`)
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxxxxx

# Must be identical to the client value
INTERNAL_API_SECRET=your_random_hex_string
```

## Run Locally

Make Sure pnpm is installed
```
npm install -g pnpm
pnpm --version
```

```bash
# Server
git clone [SERVER_REPO_URL]
cd [SERVER_FOLDER]
pnpm install
pnpm dev

# Client
git clone [CLIENT_REPO_URL]
cd [CLIENT_FOLDER]
pnpm install
pnpm dev
```

For payments, forward Stripe webhooks to the server:

```bash
stripe listen --forward-to localhost:5000/webhook
```

## 👨‍💻 Developer

**Saifur Rahman Sourav**

Built with ❤️ using Next.js and TypeScript.
