import type { Metadata } from "next";

import LoginPageClient from "@/app/(auth)/login/LoginPageClient";

export const metadata: Metadata = {
  title: "Login | AtomQuest",
  description: "Sign in to AtomQuest to manage goals, approvals, and progress.",
};

export default function LoginPage() {
  return <LoginPageClient />;
}
