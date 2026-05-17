# 🚀 AtomQuest ARIA

An enterprise-grade, intelligent Goal-Setting & Tracking Platform designed to securely align organizational Objectives and Key Results (OKRs).

## 🌟 Overview
AtomQuest ARIA provides a strict, audit-ready framework for continuous performance management. It handles complex goal hierarchies, dynamic weightage calculations (must equal 100%), manager-employee approval workflows, quarterly check-ins, and immutable system audit logging.

### The ARIA Differentiator
The **Adversarial Reasoning & Intelligence Engine (ARIA)** analyzes submitted goal sheets to automatically calculate Difficulty Bias, Alignment Scores, and flag Capacity Risks (e.g., single points of failure). It empowers managers with data-driven insights before they approve an employee's goals.

---

## 🏗️ Architecture & Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Database**: PostgreSQL (via Supabase)
- **Auth**: Supabase Auth (SSR + Middleware role guarding)
- **Styling**: Tailwind CSS + Shadcn UI foundations
- **Validation**: Zod (Server-side & Client-side)
- **AI**: OpenAI APIs (Simulated/Integrated)

---

## 🛡️ Security & Enterprise Readiness
- **Immutable Audit Logging**: PostgreSQL triggers automatically log all INSERT/UPDATE/DELETE actions into the `audit_log` table.
- **Strict Role-Level Security (RLS)**: Employees can only read/write their own data. Managers can only query data linked to users where `users.manager_id` matches their own ID.
- **Server-Side Type Safety**: Full end-to-end Zod schemas parsing relational SQL arrays.
- **State Machine Integrity**: Goals are locked sequentially. Draft &rarr; Submitted &rarr; Rework &rarr; Approved &rarr; Locked. Quarterly achievements cannot be logged unless the sheet is in an `approved` state.

---

## 💻 Features
- **Top-Down Shared Goals**: Link child goals directly to manager goals to build cascading alignment.
- **Weightage Engine**: Client and server restrict goal submission unless weightage dynamically sums to exactly 100.00%.
- **Reporting Dashboard**: Manager bottlenecks, completion percentages, and team progress.
- **CSV Exporter**: Real-time flat-file export of multi-relational SQL data.
- **Smart Validation**: Blocks UoM mismatches (e.g., a "binary zero" metric cannot have a target date).

---

## 🚀 Setup & Local Development

### 1. Database Setup
1. Create a Supabase project.
2. Navigate to the SQL Editor and run the entire `schema.sql` script to initialize all tables, roles, triggers, and RLS policies.
3. Run the `seed_auth.mjs` script via node to insert the mock users into Supabase Auth and the public `users` table.

### 2. Environment Variables
Copy `.env.example` to `.env.local` and populate it with your Supabase credentials.
```bash
cp .env.example .env.local
```

### 3. Install & Run
```bash
npm install
npm run dev
```

---

## 🌍 Vercel Deployment Instructions

To deploy AtomQuest ARIA to Vercel for production:
1. Push this repository to GitHub.
2. In Vercel, click **Add New Project** and select the repository.
3. In the **Environment Variables** section, add all keys from your `.env.local` (ensure `NEXT_PUBLIC_APP_URL` is set to your Vercel generated domain).
4. Click **Deploy**. The `npm run build` will verify type-safety and generate the static and serverless routes automatically!

---

## 🔑 Demo Credentials

To experience the full flow, test with the following personas:

**Administrator (Audit & Global View)**
- **Email**: admin@atomquest.demo
- **Password**: Admin@123

**Manager (Review & Analytics)**
- **Email**: manager@atomquest.demo
- **Password**: Manager@123

**Employee (Goal Setting & Achievements)**
- **Email**: employee@atomquest.demo
- **Password**: Employee@123
