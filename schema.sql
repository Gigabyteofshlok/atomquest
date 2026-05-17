-- 1. USERS TABLE (extends Supabase auth.users)
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('employee', 'manager', 'admin')),
  manager_id UUID REFERENCES public.users(id),
  department TEXT,
  designation TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. THRUST AREAS
CREATE TABLE public.thrust_areas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_by UUID REFERENCES public.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. GOAL CYCLES
CREATE TABLE public.goal_cycles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  fiscal_year TEXT NOT NULL,
  goal_setting_opens DATE NOT NULL,
  goal_setting_closes DATE NOT NULL,
  q1_opens DATE NOT NULL,
  q1_closes DATE NOT NULL,
  q2_opens DATE NOT NULL,
  q2_closes DATE NOT NULL,
  q3_opens DATE NOT NULL,
  q3_closes DATE NOT NULL,
  q4_opens DATE NOT NULL,
  q4_closes DATE NOT NULL,
  is_active BOOLEAN DEFAULT FALSE,
  created_by UUID REFERENCES public.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. GOAL SHEETS (one per employee per cycle)
CREATE TABLE public.goal_sheets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id UUID NOT NULL REFERENCES public.users(id),
  cycle_id UUID NOT NULL REFERENCES public.goal_cycles(id),
  status TEXT NOT NULL DEFAULT 'draft' 
    CHECK (status IN ('draft','submitted','under_review',
                      'rework','approved','locked')),
  submitted_at TIMESTAMPTZ,
  approved_at TIMESTAMPTZ,
  approved_by UUID REFERENCES public.users(id),
  rework_reason TEXT,
  total_weightage NUMERIC GENERATED ALWAYS AS (0) STORED,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(employee_id, cycle_id)
);

-- 5. GOALS
CREATE TABLE public.goals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sheet_id UUID NOT NULL REFERENCES public.goal_sheets(id) 
    ON DELETE CASCADE,
  thrust_area_id UUID NOT NULL REFERENCES public.thrust_areas(id),
  title TEXT NOT NULL,
  description TEXT,
  uom_type TEXT NOT NULL 
    CHECK (uom_type IN ('min','max','timeline','zero')),
  target_value NUMERIC,
  target_date DATE,
  weightage NUMERIC NOT NULL 
    CHECK (weightage >= 10 AND weightage <= 100),
  is_shared BOOLEAN DEFAULT FALSE,
  shared_from_goal_id UUID REFERENCES public.goals(id),
  primary_owner_id UUID REFERENCES public.users(id),
  display_order INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. ACHIEVEMENTS (quarterly actuals)
CREATE TABLE public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  goal_id UUID NOT NULL REFERENCES public.goals(id) 
    ON DELETE CASCADE,
  quarter TEXT NOT NULL 
    CHECK (quarter IN ('Q1','Q2','Q3','Q4')),
  actual_value NUMERIC,
  actual_date DATE,
  status TEXT NOT NULL DEFAULT 'not_started'
    CHECK (status IN ('not_started','on_track','completed',
                      'at_risk','missed')),
  progress_score NUMERIC,
  employee_notes TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  updated_by UUID REFERENCES public.users(id),
  UNIQUE(goal_id, quarter)
);

-- 7. CHECKIN COMMENTS (manager feedback)
CREATE TABLE public.checkin_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  goal_id UUID NOT NULL REFERENCES public.goals(id),
  manager_id UUID NOT NULL REFERENCES public.users(id),
  quarter TEXT NOT NULL 
    CHECK (quarter IN ('Q1','Q2','Q3','Q4')),
  comment TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. AUDIT LOG (immutable — no updates, no deletes)
CREATE TABLE public.audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  table_name TEXT NOT NULL,
  record_id UUID NOT NULL,
  action TEXT NOT NULL CHECK (action IN ('INSERT','UPDATE','DELETE')),
  changed_by UUID REFERENCES public.users(id),
  old_value JSONB,
  new_value JSONB,
  changed_at TIMESTAMPTZ DEFAULT NOW(),
  ip_address TEXT,
  user_agent TEXT
);

-- 9. ESCALATION RULES
CREATE TABLE public.escalation_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rule_name TEXT NOT NULL,
  trigger_event TEXT NOT NULL 
    CHECK (trigger_event IN (
      'goal_not_submitted','goal_not_approved',
      'checkin_not_completed'
    )),
  days_threshold INTEGER NOT NULL,
  escalate_to TEXT NOT NULL 
    CHECK (escalate_to IN ('manager','skip_level','hr')),
  is_active BOOLEAN DEFAULT TRUE,
  created_by UUID REFERENCES public.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. ESCALATION LOG
CREATE TABLE public.escalation_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rule_id UUID REFERENCES public.escalation_rules(id),
  employee_id UUID REFERENCES public.users(id),
  cycle_id UUID REFERENCES public.goal_cycles(id),
  escalated_to UUID REFERENCES public.users(id),
  escalation_type TEXT NOT NULL,
  resolved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. ARIA GOAL ANALYSIS (AI intelligence layer)
CREATE TABLE public.aria_analysis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sheet_id UUID NOT NULL REFERENCES public.goal_sheets(id),
  goal_id UUID REFERENCES public.goals(id),
  analysis_type TEXT NOT NULL 
    CHECK (analysis_type IN (
      'difficulty_score','alignment_score',
      'capacity_collision','forward_simulation',
      'causal_attribution'
    )),
  score NUMERIC,
  flags JSONB,
  recommendation TEXT,
  cohort_data JSONB,
  simulation_data JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =============================================================
-- SECTION 3: ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================================

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.goal_sheets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.checkin_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users_read_all" ON public.users
  FOR SELECT USING (true);

CREATE POLICY "users_insert_admin" ON public.users
  FOR INSERT WITH CHECK (
    (SELECT role FROM public.users WHERE id = auth.uid()) = 'admin'
  );

CREATE POLICY "users_update_admin" ON public.users
  FOR UPDATE USING (
    (SELECT role FROM public.users WHERE id = auth.uid()) = 'admin'
  );

CREATE POLICY "users_insert_self_or_service" ON public.users
  FOR INSERT WITH CHECK (
    true -- Service role bypassed, but we allow simple upserts from seed script
  );

CREATE POLICY "goal_sheets_employee_own" ON public.goal_sheets
  FOR ALL USING (
    employee_id = auth.uid()
    OR
    (SELECT role FROM public.users WHERE id = auth.uid()) = 'admin'
    OR
    employee_id IN (
      SELECT id FROM public.users WHERE manager_id = auth.uid()
    )
  );

CREATE POLICY "goals_via_sheet_access" ON public.goals
  FOR ALL USING (
    sheet_id IN (
      SELECT id FROM public.goal_sheets WHERE
        employee_id = auth.uid()
        OR employee_id IN (
          SELECT id FROM public.users WHERE manager_id = auth.uid()
        )
        OR (SELECT role FROM public.users WHERE id = auth.uid()) = 'admin'
    )
  );

CREATE POLICY "achievements_via_goal_access" ON public.achievements
  FOR ALL USING (
    goal_id IN (
      SELECT g.id FROM public.goals g
      JOIN public.goal_sheets gs ON g.sheet_id = gs.id
      WHERE
        gs.employee_id = auth.uid()
        OR gs.employee_id IN (
          SELECT id FROM public.users WHERE manager_id = auth.uid()
        )
        OR (SELECT role FROM public.users WHERE id = auth.uid()) = 'admin'
    )
  );

CREATE POLICY "audit_log_read" ON public.audit_log
  FOR SELECT USING (
    (SELECT role FROM public.users WHERE id = auth.uid()) 
      IN ('manager','admin')
  );

CREATE POLICY "audit_log_insert_service" ON public.audit_log
  FOR INSERT WITH CHECK (true);

-- =============================================================
-- SECTION 4: DATABASE TRIGGERS
-- =============================================================

CREATE OR REPLACE FUNCTION check_max_goals()
RETURNS TRIGGER AS $$
BEGIN
  IF (
    SELECT COUNT(*) FROM public.goals 
    WHERE sheet_id = NEW.sheet_id
  ) >= 8 THEN
    RAISE EXCEPTION 
      'VALIDATION_ERROR: Maximum 8 goals allowed per goal sheet.';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER enforce_max_goals
  BEFORE INSERT ON public.goals
  FOR EACH ROW EXECUTE FUNCTION check_max_goals();


CREATE OR REPLACE FUNCTION enforce_goal_lock()
RETURNS TRIGGER AS $$
DECLARE
  sheet_status TEXT;
BEGIN
  SELECT status INTO sheet_status 
  FROM public.goal_sheets 
  WHERE id = OLD.sheet_id;
  
  IF sheet_status IN ('approved', 'locked') THEN
    IF (
      SELECT role FROM public.users WHERE id = auth.uid()
    ) != 'admin' THEN
      RAISE EXCEPTION 
        'LOCK_VIOLATION: Goals cannot be edited after approval.';
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER enforce_goal_lock_on_update
  BEFORE UPDATE ON public.goals
  FOR EACH ROW EXECUTE FUNCTION enforce_goal_lock();


CREATE OR REPLACE FUNCTION write_audit_log()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.audit_log (
    table_name, record_id, action, 
    changed_by, old_value, new_value
  ) VALUES (
    TG_TABLE_NAME,
    COALESCE(NEW.id, OLD.id),
    TG_OP,
    auth.uid(),
    CASE WHEN TG_OP = 'DELETE' THEN row_to_json(OLD)::jsonb 
         ELSE NULL END,
    CASE WHEN TG_OP != 'DELETE' THEN row_to_json(NEW)::jsonb 
         ELSE NULL END
  );
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER audit_goals
  AFTER INSERT OR UPDATE OR DELETE ON public.goals
  FOR EACH ROW EXECUTE FUNCTION write_audit_log();

CREATE TRIGGER audit_achievements
  AFTER INSERT OR UPDATE OR DELETE ON public.achievements
  FOR EACH ROW EXECUTE FUNCTION write_audit_log();

CREATE TRIGGER audit_goal_sheets
  AFTER UPDATE ON public.goal_sheets
  FOR EACH ROW EXECUTE FUNCTION write_audit_log();


CREATE OR REPLACE FUNCTION sync_shared_goal_achievement()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.achievements a
  SET 
    actual_value = NEW.actual_value,
    actual_date = NEW.actual_date,
    progress_score = NEW.progress_score,
    updated_at = NOW()
  FROM public.goals g
  WHERE 
    a.goal_id = g.id
    AND g.shared_from_goal_id = (
      SELECT shared_from_goal_id 
      FROM public.goals 
      WHERE id = NEW.goal_id
      AND primary_owner_id = (
        SELECT employee_id FROM public.goal_sheets 
        WHERE id = (
          SELECT sheet_id FROM public.goals WHERE id = NEW.goal_id
        )
      )
    )
    AND a.quarter = NEW.quarter
    AND g.id != NEW.goal_id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER sync_shared_achievements
  AFTER INSERT OR UPDATE ON public.achievements
  FOR EACH ROW EXECUTE FUNCTION sync_shared_goal_achievement();
  
-- =============================================================
-- SEED DATA (Thrust Areas and Goal Cycles)
-- =============================================================

INSERT INTO public.thrust_areas (name, description) VALUES
  ('Revenue Growth', 'Goals tied to sales, revenue, and market expansion'),
  ('Operational Excellence', 'Efficiency, TAT, cost reduction goals'),
  ('Customer Experience', 'NPS, CSAT, retention goals'),
  ('People & Culture', 'Team development, training, engagement'),
  ('Safety & Compliance', 'Safety incidents, audit, regulatory goals')
ON CONFLICT DO NOTHING;

INSERT INTO public.goal_cycles (id, name, fiscal_year, goal_setting_opens, goal_setting_closes, q1_opens, q1_closes, q2_opens, q2_closes, q3_opens, q3_closes, q4_opens, q4_closes, is_active)
VALUES (
  gen_random_uuid(), 'FY 2025-26', '2025-26',
  '2025-05-01', '2025-05-31',
  '2025-07-01', '2025-07-31',
  '2025-10-01', '2025-10-31',
  '2026-01-01', '2026-01-31',
  '2026-03-01', '2026-04-30',
  TRUE
);
