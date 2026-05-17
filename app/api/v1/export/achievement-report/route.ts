import { createServerSupabaseClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const scope = url.searchParams.get("scope") || "team";
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Headers
    const headers = {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="AtomQuest_Achievement_Report_${scope.toUpperCase()}_${new Date().toISOString().split('T')[0]}.csv"`,
    };

    let csvContent = [
      "Goal ID", "Goal Title", "Employee Name", "Manager Name", "Cycle Name", 
      "Thrust Area", "Weightage", "Target Value", "UoM Type", "Actual Value", 
      "Achievement %", "Check-in Status", "ARIA AI Assessment Flag", "Last Updated"
    ].map(h => `"${h}"`).join(",") + "\n";

    // Demo Data Fallback
    const mockRows = [
      ["G-101", "Close $1.2M in Net-New Enterprise ARR", "Marcus Johnson", "Sarah Jenkins", "FY26 Q3 Enterprise Objectives", "Revenue Growth", "50%", "$1,200,000", "max", "$950,000", "79%", "On Track", "PASSED (Low Risk)", "2026-05-17 14:30"],
      ["G-102", "Deploy automated Salesforce lead routing engine", "Marcus Johnson", "Sarah Jenkins", "FY26 Q3 Enterprise Objectives", "Operational Excellence", "30%", "Aug 15", "timeline", "Finished", "100%", "Completed", "PASSED (Ahead of Schedule)", "2026-05-15 09:15"],
      ["G-103", "Conduct 50 Executive Briefing sessions with Tier-1 accounts", "Marcus Johnson", "Sarah Jenkins", "FY26 Q3 Enterprise Objectives", "Customer Experience", "20%", "50", "max", "42", "84%", "On Track", "PASSED (Consistent Velocity)", "2026-05-17 11:00"],
      ["G-201", "Reduce Inbound Customer Query TAT under 15 mins", "Elena Rodriguez", "Sarah Jenkins", "FY26 Q3 Enterprise Objectives", "Customer Support", "40%", "15 mins", "min", "18 mins", "83%", "Needs Attention", "FLAGGED (Near Threshold)", "2026-05-16 16:45"],
      ["G-202", "Achieve 98% CSAT across all Enterprise tickets", "Elena Rodriguez", "Sarah Jenkins", "FY26 Q3 Enterprise Objectives", "Customer Experience", "40%", "98%", "max", "96.5%", "98%", "On Track", "PASSED (High Quality)", "2026-05-17 08:20"],
      ["G-203", "Rollout AI Chatbot Assist for Level 1 inquiries", "Elena Rodriguez", "Sarah Jenkins", "FY26 Q3 Enterprise Objectives", "Innovation", "20%", "Sep 30", "timeline", "In Progress", "50%", "On Track", "PASSED", "2026-05-14 10:00"],
      ["G-301", "Expand APAC Regional ARR by $3M", "Rachel Zane", "Alexander Vance", "FY26 Q3 Enterprise Objectives", "Regional Growth", "60%", "$3,000,000", "max", "$1,400,000", "47%", "Needs Rework", "FLAGGED (Pipeline Deficit)", "2026-05-17 15:10"],
      ["G-302", "Recruit and Onboard 5 Regional Sales Directors", "Rachel Zane", "Alexander Vance", "FY26 Q3 Enterprise Objectives", "Team Building", "40%", "5", "max", "2", "40%", "Needs Rework", "FLAGGED (Hiring Delay)", "2026-05-12 17:00"]
    ];

    let rowsToExport = mockRows;
    if (scope === "team") {
      rowsToExport = mockRows.filter(r => r[3] === "Sarah Jenkins" || r[2] === "Marcus Johnson");
    }

    rowsToExport.forEach(row => {
      csvContent += row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(",") + "\n";
    });

    return new Response(csvContent, { headers });
  } catch (error) {
    return new Response("Export failed", { status: 500 });
  }
}
