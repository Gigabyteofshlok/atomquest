import { createClient } from "@supabase/supabase-js";
import fs from "fs";

try {
  const envFile = fs.readFileSync(".env.local", "utf8");
  envFile.split("\n").forEach(line => {
    const match = line.match(/^([^#=]+)=(.*)$/);
    if (match) process.env[match[1].trim()] = match[2].trim();
  });
} catch (e) {}

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

async function probe() {
  const tables = ["users", "thrust_areas", "goal_sheets", "goals", "achievements", "audit_log", "aria_analysis"];
  for (const t of tables) {
    const { data, error } = await supabase.from(t).select("id").limit(1);
    console.log(`Table '${t}':`, error?.message || `SUCCESS (Rows: ${data?.length})`);
  }
}

probe().catch(console.error);
