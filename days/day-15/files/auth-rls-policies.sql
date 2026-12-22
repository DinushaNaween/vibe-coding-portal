-- ============================================================================
-- Day 15: User Accounts & Login — Auth + Row-Level Security (RLS)
-- Upgrades Day 14's `tracker_entries` table from shared demo to private per-user data
-- ============================================================================
-- HOW TO USE THIS FILE:
-- 1. Open your Supabase project -> left sidebar -> "SQL Editor".
-- 2. Click "New query", paste this entire file, and click "Run".
-- 3. In Supabase -> Authentication -> Providers -> Email:
--    For fast classroom testing, you can temporarily toggle "Confirm email" OFF
--    (remember to turn it back ON before launching to real public users!).
-- ============================================================================

-- 1. Add an owner column (`user_id`) to every row in `tracker_entries`.
--    DEFAULT auth.uid() automatically stamps new rows with the currently
--    logged-in user's ID, even if the frontend doesn't send `user_id` manually.
ALTER TABLE public.tracker_entries
  ADD COLUMN IF NOT EXISTS user_id uuid
  REFERENCES auth.users(id)
  ON DELETE CASCADE
  DEFAULT auth.uid();

-- 2. Add a small index so filtering by user_id stays fast as the table grows.
CREATE INDEX IF NOT EXISTS tracker_entries_user_id_idx
  ON public.tracker_entries (user_id);

-- 3. Make sure Row-Level Security (RLS) is turned ON.
ALTER TABLE public.tracker_entries ENABLE ROW LEVEL SECURITY;

-- 4. REMOVE Day 14's temporary wide-open demo policy!
--    Leaving an open `USING (true)` policy active would let any anonymous visitor
--    keep reading everyone else's rows.
DROP POLICY IF EXISTS "Day 14 temporary public demo access" ON public.tracker_entries;

-- Clean up any older versions of these policies if you re-run this script.
DROP POLICY IF EXISTS "Users can view their own entries" ON public.tracker_entries;
DROP POLICY IF EXISTS "Users can insert their own entries" ON public.tracker_entries;
DROP POLICY IF EXISTS "Users can update their own entries" ON public.tracker_entries;
DROP POLICY IF EXISTS "Users can delete their own entries" ON public.tracker_entries;

-- 5. Create 4 strict per-user policies (one for each CRUD action).
--    `auth.uid()` returns the verified user ID from the logged-in user's session token.

-- READ (SELECT): Users can only see rows where `user_id` matches their own ID.
CREATE POLICY "Users can view their own entries"
  ON public.tracker_entries
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- CREATE (INSERT): Users can only insert rows stamped with their own `user_id`.
-- (Combined with DEFAULT auth.uid(), new rows automatically belong to the creator.)
CREATE POLICY "Users can insert their own entries"
  ON public.tracker_entries
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- UPDATE: Users can only edit their own rows, and cannot reassign them to someone else.
CREATE POLICY "Users can update their own entries"
  ON public.tracker_entries
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- DELETE: Users can only delete their own rows.
CREATE POLICY "Users can delete their own entries"
  ON public.tracker_entries
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- ============================================================================
-- NOTE ON DAY 14 SAMPLE ROWS:
-- Any rows created during Day 14 have `user_id = NULL`. Because `auth.uid() = NULL`
-- is never true, those old demo rows are now safely hidden from everyone!
-- You can delete old NULL rows later in Table Editor, or test fresh by signing up
-- User A in Chrome and User B in an Incognito window.
-- ============================================================================
