import type { SupabaseClient } from "@supabase/supabase-js";

import type { UserRole } from "@/types/api";

export interface UserRoleRecord {
  id: string;
  role: UserRole;
  manager_id: string | null;
}

export interface UserProfileRecord {
  full_name: string | null;
  role: UserRole | null;
  department: string | null;
  designation: string | null;
}

export async function getUserRoleRecordById(
  supabase: SupabaseClient,
  userId: string,
): Promise<{ data: UserRoleRecord | null; errorMessage: string | null }> {
  const { data, error } = await supabase
    .from("users")
    .select("id, role, manager_id")
    .eq("id", userId)
    .single();

  if (error) {
    return { data: null, errorMessage: error.message };
  }

  return {
    data: {
      id: data.id,
      role: data.role as UserRole,
      manager_id: data.manager_id,
    },
    errorMessage: null,
  };
}

export async function getUserProfileById(
  supabase: SupabaseClient,
  userId: string,
): Promise<{ data: UserProfileRecord | null; errorMessage: string | null }> {
  const { data, error } = await supabase
    .from("users")
    .select("full_name, role, department, designation")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    return { data: null, errorMessage: error.message };
  }

  return {
    data: {
      full_name: data?.full_name ?? null,
      role: (data?.role as UserRole | null) ?? null,
      department: data?.department ?? null,
      designation: data?.designation ?? null,
    },
    errorMessage: null,
  };
}

export async function isManagerOfEmployee(
  supabase: SupabaseClient,
  managerId: string,
  employeeId: string,
): Promise<{ isManager: boolean; errorMessage: string | null }> {
  if (managerId === employeeId) {
    return { isManager: true, errorMessage: null };
  }

  const { data, error } = await supabase
    .from("users")
    .select("id")
    .eq("id", employeeId)
    .eq("manager_id", managerId)
    .maybeSingle();

  if (error) {
    return { isManager: false, errorMessage: error.message };
  }

  return {
    isManager: Boolean(data),
    errorMessage: null,
  };
}
