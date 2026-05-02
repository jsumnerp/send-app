-- ============================================================
-- SEND Training Protocol — Supabase Schema
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor)
-- ============================================================

-- 1. SESSIONS (one row per user/week/day)
CREATE TABLE IF NOT EXISTS sessions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  week_start  DATE NOT NULL,
  day         TEXT NOT NULL CHECK (day IN ('Mon','Tue','Wed','Thu','Fri','Sat','Sun')),
  complete    BOOLEAN NOT NULL DEFAULT FALSE,
  exercises   JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, week_start, day)
);

CREATE INDEX IF NOT EXISTS sessions_user_week_idx ON sessions(user_id, week_start);

-- 2. WEIGHTS (bodyweight log)
CREATE TABLE IF NOT EXISTS weights (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  value      NUMERIC(5,2) NOT NULL,
  date       DATE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS weights_user_date_idx ON weights(user_id, date DESC);

-- 3. SENDS (climbing achievements)
CREATE TABLE IF NOT EXISTS sends (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  grade      TEXT NOT NULL,
  name       TEXT NOT NULL,
  date       DATE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS sends_user_date_idx ON sends(user_id, date DESC);

-- 4. LIFT PRs (one row per exercise per user, updated when beaten)
CREATE TABLE IF NOT EXISTS lift_prs (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  exercise_name TEXT NOT NULL,
  weight        NUMERIC(5,2) NOT NULL,
  reps          INTEGER NOT NULL,
  date          DATE NOT NULL,
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, exercise_name)
);

-- ============================================================
-- AUTO-UPDATE updated_at on sessions and lift_prs
-- ============================================================
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS sessions_updated_at ON sessions;
CREATE TRIGGER sessions_updated_at
  BEFORE UPDATE ON sessions
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS lift_prs_updated_at ON lift_prs;
CREATE TRIGGER lift_prs_updated_at
  BEFORE UPDATE ON lift_prs
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ============================================================
-- ROW LEVEL SECURITY
-- Even though it's a single-user app, RLS ensures your data is
-- scoped to your auth user. The anon key is in the browser, so
-- without RLS anyone could read/write your data.
-- ============================================================

ALTER TABLE sessions  ENABLE ROW LEVEL SECURITY;
ALTER TABLE weights   ENABLE ROW LEVEL SECURITY;
ALTER TABLE sends     ENABLE ROW LEVEL SECURITY;
ALTER TABLE lift_prs  ENABLE ROW LEVEL SECURITY;

-- Sessions policies
DROP POLICY IF EXISTS "Users can manage own sessions" ON sessions;
CREATE POLICY "Users can manage own sessions" ON sessions
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Weights policies
DROP POLICY IF EXISTS "Users can manage own weights" ON weights;
CREATE POLICY "Users can manage own weights" ON weights
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Sends policies
DROP POLICY IF EXISTS "Users can manage own sends" ON sends;
CREATE POLICY "Users can manage own sends" ON sends
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Lift PRs policies
DROP POLICY IF EXISTS "Users can manage own PRs" ON lift_prs;
CREATE POLICY "Users can manage own PRs" ON lift_prs
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
