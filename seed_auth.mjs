import { createClient } from "@supabase/supabase-js";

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
  {
    email: "admin@atomquest.demo",
    password: "Admin@123",
    role: "admin",
    full_name: "Rajesh Kumar",
    department: "HR",
    designation: "HR Manager",
  },
  {
    email: "manager@atomquest.demo",
    password: "Manager@123",
    role: "manager",
    full_name: "Priya Sharma",
    department: "Sales",
    designation: "Sales Manager",
  },
  {
    email: "employee@atomquest.demo",
    password: "Employee@123",
    role: "employee",
    full_name: "Amit Patel",
    department: "Sales",
    designation: "Sales Executive",
  },
];

async function seed() {
  console.log("Connecting to Supabase at", supabaseUrl);

  for (const acc of accounts) {
    console.log(`\nProcessing ${acc.email}...`);

    let userId = null;

    // 1. Create or get auth user
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: acc.email,
      password: acc.password,
      email_confirm: true,
    });

    if (authError) {
      if (authError.message.includes("already exists") || authError.status === 422) {
        console.log(`Auth user ${acc.email} already exists. Fetching ID...`);
        const { data: listData } = await supabase.auth.admin.listUsers();
        const existing = listData?.users.find((u) => u.email === acc.email);
        if (existing) {
          userId = existing.id;
          // Ensure password is correct
          await supabase.auth.admin.updateUserById(userId, { password: acc.password });
        } else {
          console.error("Could not find existing user ID for", acc.email);
          continue;
        }
      } else {
        console.error("Error creating auth user:", authError);
        continue;
      }
    } else {
      userId = authData?.user?.id;
      console.log(`Created auth user ${acc.email} with ID ${userId}`);
    }

    if (!userId) continue;

    // 2. Upsert profile in public.users
    const { error: profileError } = await supabase.from("users").upsert({
      id: userId,
      email: acc.email,
      full_name: acc.full_name,
      role: acc.role,
      department: acc.department,
      designation: acc.designation,
    });

    if (profileError) {
      console.error(`Error inserting profile for ${acc.email}:`, profileError);
    } else {
      console.log(`Successfully synced profile for ${acc.email}`);
    }
  }

  // 3. Set up manager_id relations
  console.log("\nSetting up manager_id hierarchy...");
  const { data: users } = await supabase.from("users").select("id, role");
  
  if (users) {
    const adminId = users.find((u) => u.role === "admin")?.id;
    const managerId = users.find((u) => u.role === "manager")?.id;
    const employeeId = users.find((u) => u.role === "employee")?.id;

    if (managerId && adminId) {
      await supabase.from("users").update({ manager_id: adminId }).eq("id", managerId);
      console.log("Manager -> Admin relation set.");
    }
    if (employeeId && managerId) {
      await supabase.from("users").update({ manager_id: managerId }).eq("id", employeeId);
      console.log("Employee -> Manager relation set.");
    }
  }

  console.log("\nSeed complete!");
}

seed().catch(console.error);
