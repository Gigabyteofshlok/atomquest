import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";
import fs from "fs";

try {
  const envFile = fs.readFileSync(".env.local", "utf8");
  envFile.split("\n").forEach(line => {
    const match = line.match(/^([^#=]+)=(.*)$/);
    if (match) process.env[match[1].trim()] = match[2].trim();
  });
} catch (e) {
  console.log("No .env.local found or error reading.");
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const accounts = [
  { email: "admin@atomquest.demo", password: "Admin@123", role: "admin", full_name: "Sarah Jenkins", department: "Executive", designation: "Chief Executive Officer" },
  { email: "manager@atomquest.demo", password: "Manager@123", role: "manager", full_name: "David Chen", department: "Sales", designation: "VP of Enterprise Sales" },
  { email: "employee@atomquest.demo", password: "Employee@123", role: "employee", full_name: "Marcus Johnson", department: "Sales", designation: "Senior Account Executive" },
  { email: "analyst@atomquest.demo", password: "Employee@123", role: "employee", full_name: "Elena Rodriguez", department: "Sales", designation: "Sales Operations Analyst" },
];

async function seed() {
  console.log("🚀 Starting Enterprise Demo Data Seeding...");

  // 1. Create Users
  let userIds = {};
  for (const acc of accounts) {
    let userId = null;
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: acc.email, password: acc.password, email_confirm: true,
    });

    if (authError && (authError.message.includes("already exists") || authError.status === 422)) {
      const { data: listData } = await supabase.auth.admin.listUsers();
      userId = listData?.users.find((u) => u.email === acc.email)?.id;
      if (userId) await supabase.auth.admin.updateUserById(userId, { password: acc.password });
    } else if (authData?.user) {
      userId = authData.user.id;
    }

    if (userId) {
      userIds[acc.role === "employee" ? acc.email.split("@")[0] : acc.role] = userId;
      await supabase.from("users").upsert({
        id: userId, email: acc.email, full_name: acc.full_name, role: acc.role, department: acc.department, designation: acc.designation,
      });
    }
  }

  // 2. Setup Hierarchy
  if (userIds.admin && userIds.manager) await supabase.from("users").update({ manager_id: userIds.admin }).eq("id", userIds.manager);
  if (userIds.manager && userIds.employee) await supabase.from("users").update({ manager_id: userIds.manager }).eq("id", userIds.employee);
  if (userIds.manager && userIds.analyst) await supabase.from("users").update({ manager_id: userIds.manager }).eq("id", userIds.analyst);

  // 3. Fetch or Create Active Goal Cycle
  const { data: cycles } = await supabase.from("goal_cycles").select("*").eq("is_active", true).limit(1);
  let cycle = cycles?.[0];
  if (!cycle) {
    console.log("No active goal cycle found, inserting 'FY 2026-27'...");
    const { data: insCyc, error: insErr } = await supabase.from("goal_cycles").insert({
      name: "FY 2026-27", fiscal_year: "2026-27", is_active: true,
      goal_setting_opens: "2026-05-01", goal_setting_closes: "2026-05-31",
      q1_opens: "2026-07-01", q1_closes: "2026-07-31",
      q2_opens: "2026-10-01", q2_closes: "2026-10-31",
      q3_opens: "2027-01-01", q3_closes: "2027-01-31",
      q4_opens: "2027-03-01", q4_closes: "2027-04-30"
    }).select().single();
    if (insErr) console.error("Error inserting cycle:", insErr);
    cycle = insCyc;
  }

  // 4. Fetch or Create Thrust Areas
  const { data: existingAreas } = await supabase.from("thrust_areas").select("id, name");
  let revArea = existingAreas?.find(a => a.name === "Revenue Growth")?.id;
  let opsArea = existingAreas?.find(a => a.name === "Operational Excellence")?.id;
  let csArea = existingAreas?.find(a => a.name === "Customer Experience")?.id;

  if (!revArea) {
    const { data: ins } = await supabase.from("thrust_areas").insert([
      { name: "Revenue Growth", description: "Goals tied to sales and revenue." },
      { name: "Operational Excellence", description: "Efficiency and TAT goals." },
      { name: "Customer Experience", description: "NPS and CSAT goals." }
    ]).select();
    revArea = ins?.find(a => a.name === "Revenue Growth")?.id;
    opsArea = ins?.find(a => a.name === "Operational Excellence")?.id;
    csArea = ins?.find(a => a.name === "Customer Experience")?.id;
  }

  const areaMap = { rev: revArea, ops: opsArea, cs: csArea };

  // 5. Create Goal Sheets & Goals
  await supabase.from("goal_sheets").delete().eq("cycle_id", cycle.id);

  // Manager Goal Sheet (Approved)
  const { data: mgrSheet } = await supabase.from("goal_sheets").insert({
    employee_id: userIds.manager, cycle_id: cycle.id, status: "approved"
  }).select().single();

  const { data: mgrGoal } = await supabase.from("goals").insert({
    sheet_id: mgrSheet.id, thrust_area_id: areaMap.rev, title: "Achieve $5M Net-New ARR across North America",
    description: "Drive major expansion in the enterprise sector.", uom_type: "max", target_value: 5000000, weightage: 60, display_order: 1
  }).select().single();

  await supabase.from("goals").insert({
    sheet_id: mgrSheet.id, thrust_area_id: areaMap.ops, title: "Reduce sales cycle duration to 45 days",
    uom_type: "min", target_value: 45, weightage: 40, display_order: 2
  });

  // Analyst Goal Sheet (Approved & has achievements)
  const { data: analystSheet } = await supabase.from("goal_sheets").insert({
    employee_id: userIds.analyst, cycle_id: cycle.id, status: "approved"
  }).select().single();

  const { data: analystGoal } = await supabase.from("goals").insert({
    sheet_id: analystSheet.id, thrust_area_id: areaMap.ops, title: "Implement new Salesforce routing engine",
    description: "Build and deploy the lead routing system to reduce response time.", uom_type: "timeline", target_date: "2026-08-15", weightage: 100, display_order: 1
  }).select().single();

  // Insert an achievement for analyst
  await supabase.from("achievements").insert({
    goal_id: analystGoal.id, quarter: "Q3", actual_value: null, achievement_percentage: 85, manager_score: null, comments: "Routing logic designed and tested in staging. Awaiting final prod rollout."
  });

  // Employee Goal Sheet (Submitted & pending review)
  const { data: empSheet } = await supabase.from("goal_sheets").insert({
    employee_id: userIds.employee, cycle_id: cycle.id, status: "submitted"
  }).select().single();

  await supabase.from("goals").insert({
    sheet_id: empSheet.id, thrust_area_id: areaMap.rev, title: "Close $1.2M in Enterprise Deals",
    description: "Focus on closing the Acme Corp and Globex accounts.", uom_type: "max", target_value: 1200000, weightage: 65, display_order: 1,
    is_shared: true, shared_from_goal_id: mgrGoal.id, primary_owner_id: userIds.manager
  });

  await supabase.from("goals").insert({
    sheet_id: empSheet.id, thrust_area_id: areaMap.rev, title: "Conduct 50 Exec Briefing Calls",
    uom_type: "max", target_value: 50, weightage: 35, display_order: 2
  });

  // 6. Pre-Seed ARIA Analysis for Employee's Sheet
  await supabase.from("aria_analysis").delete().eq("sheet_id", empSheet.id);
  await supabase.from("aria_analysis").insert({
    sheet_id: empSheet.id, analysis_type: "alignment_score", score: 88,
    flags: ["Capacity Risk: Goal 'Close $1.2M in Enterprise Deals' carries extreme weight (65%). High single-point-of-failure risk if pipeline stalls."],
    recommendation: "Consider breaking down the $1.2M ARR goal into smaller pipeline generation and closing KPIs to de-risk the weightage.",
    simulation_data: { difficultyScore: 92, totalGoalsAnalyzed: 2 }
  });

  console.log("✅ Demo Data Seeding Complete! Realistic SaaS environment established.");
}

seed().catch(console.error);
