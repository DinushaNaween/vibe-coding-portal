-- ============================================================================
-- Day 14: Adding Memory — Databases with Supabase
-- Sample Schema: Expenses & Client Leads Tracker
-- ============================================================================
-- HOW TO USE THIS FILE:
-- 1. Open your Supabase project -> left sidebar -> "SQL Editor".
-- 2. Click "New query", paste this entire file, and click "Run".
-- 3. Open "Table Editor" in the left sidebar to see your new `tracker_entries` table!
-- ============================================================================

-- 1. Create the main table to store either Expenses or Client Leads.
--    Each row is one record; each column holds one specific piece of data.
CREATE TABLE IF NOT EXISTS public.tracker_entries (
  -- Unique ID generated automatically by Postgres for every new row
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),

  -- 'expense' or 'lead' (lets the same clean starter work for both tracks)
  entry_type text NOT NULL DEFAULT 'expense'
    CHECK (entry_type IN ('expense', 'lead')),

  -- Expense description (e.g., "Client Lunch") OR Lead name (e.g., "Acme Bakery")
  title text NOT NULL CHECK (char_length(trim(title)) > 0),

  -- Category (e.g., "Software", "Travel") OR Lead Source (e.g., "Referral", "Website")
  category text NOT NULL DEFAULT 'General',

  -- Dollar amount spent OR estimated deal value (always >= 0)
  amount numeric(10, 2) NOT NULL DEFAULT 0 CHECK (amount >= 0),

  -- Workflow status (Expenses: 'Pending' / 'Reimbursed'; Leads: 'New' / 'Won')
  status text NOT NULL DEFAULT 'Open',

  -- Optional short note
  notes text NOT NULL DEFAULT '',

  -- Date of the expense or lead contact
  entry_date date NOT NULL DEFAULT CURRENT_DATE,

  -- Automatic timestamp of when the row was created in the cloud
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Turn on Row-Level Security (RLS) right away so we get used to good habits.
ALTER TABLE public.tracker_entries ENABLE ROW LEVEL SECURITY;

-- 3. TEMPORARY Day 14 Demo Policy (NO LOGIN YET):
--    In Day 14, students have not built User Login yet, so everyone connects
--    using the public `anon` key. Without a policy, Supabase blocks all reads
--    and writes when RLS is enabled.
--
--    WARNING: This policy lets anyone with your URL + anon key read and write
--    rows in this table. That is ONLY for today's single-session classroom demo!
--    On Day 15, we will DELETE this temporary policy and replace it with
--    per-user rules (`auth.uid() = user_id`) so each person only sees their own data.
DROP POLICY IF EXISTS "Day 14 temporary public demo access" ON public.tracker_entries;

CREATE POLICY "Day 14 temporary public demo access"
  ON public.tracker_entries
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- 4. Optional Starter Sample Rows (so your table isn't empty on first load)
INSERT INTO public.tracker_entries (entry_type, title, category, amount, status, notes, entry_date)
VALUES
  ('expense', 'Team Coffee & Pastries', 'Meals', 24.50, 'Open', 'Weekly client kickoff', CURRENT_DATE),
  ('expense', 'Domain Name Renewal', 'Software', 14.00, 'Done', 'Annual .com renewal', CURRENT_DATE - 1),
  ('lead', 'Greenleaf Dental Clinic', 'Referral', 1200.00, 'Open', 'Needs 1-page website + booking form', CURRENT_DATE);
