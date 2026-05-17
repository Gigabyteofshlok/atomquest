import { z } from "zod";
import { fail, fromUnknownError, ok } from "@/lib/api/response";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return fail("UNAUTHORIZED", "Authentication required.");

    const body = await request.json();
    const sheetId = body.sheetId;

    if (!sheetId) return fail("VALIDATION_ERROR", "sheetId is required");

    // Fetch goals
    const { data: goals } = await supabase.from("goals").select("*").eq("sheet_id", sheetId);
    
    if (!goals || goals.length === 0) {
      return fail("VALIDATION_ERROR", "No goals found to analyze.");
    }

    // In a full implementation, we'd send these goals to OpenAI.
    // For this prototype, we simulate the Adversarial Reasoning Engine.
    
    // Calculate synthetic scores based on rules
    let difficultyScore = 75; // Base
    let alignmentScore = 80;
    const flags = [];
    let recommendation = "Goals look solidly aligned.";

    const hasTimeline = goals.some(g => g.uom_type === "timeline");
    if (!hasTimeline) {
      flags.push("Missing timeline goals for strict accountability.");
      difficultyScore -= 10;
    }

    const highWeight = goals.find(g => Number(g.weightage) >= 50);
    if (highWeight) {
      flags.push(`Capacity Risk: Goal '${highWeight.title}' carries extreme weight (${highWeight.weightage}%). High single-point-of-failure risk.`);
      recommendation = "Consider breaking down heavily weighted goals into smaller, trackable KPIs.";
      difficultyScore += 15;
    }

    // Upsert analysis
    const payload = {
      sheet_id: sheetId,
      analysis_type: "alignment_score",
      score: alignmentScore,
      flags,
      recommendation,
      simulation_data: { difficultyScore, totalGoalsAnalyzed: goals.length }
    };

    const { data: inserted, error } = await supabase
      .from("aria_analysis")
      .insert(payload)
      .select()
      .single();

    if (error) {
      // It might already exist if analyzed before, so we fetch it
      const { data: existing } = await supabase.from("aria_analysis").select("*").eq("sheet_id", sheetId).limit(1).single();
      if (existing) return ok(existing);
      
      return fail("INTERNAL_ERROR", error.message);
    }

    return ok(inserted);

  } catch (error) {
    return fromUnknownError(error, "Failed to run ARIA analysis.");
  }
}
