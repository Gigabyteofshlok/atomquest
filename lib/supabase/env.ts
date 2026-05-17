const readRequiredEnv = (key: string, staticValue?: string): string => {
  // In Next.js, dynamic process.env[key] returns undefined on the browser.
  // We must pass the static reference as a fallback for client-side evaluation.
  const value = staticValue || process.env[key];

  console.log("ENV CHECK:", key, value ? "[LOADED]" : "[MISSING]");

  if (!value || value.trim().length === 0) {
    throw new Error(
      `Missing required environment variable: ${key}. Check .env.local and Vercel environment settings.`,
    );
  }

  return value;
};

export const getSupabasePublicEnv = () => {
  return {
    url: readRequiredEnv("NEXT_PUBLIC_SUPABASE_URL", process.env.NEXT_PUBLIC_SUPABASE_URL),
    anonKey: readRequiredEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
  };
};

export const getSupabaseServiceEnv = () => {
  return {
    serviceRoleKey: readRequiredEnv("SUPABASE_SERVICE_ROLE_KEY", process.env.SUPABASE_SERVICE_ROLE_KEY),
  };
};
