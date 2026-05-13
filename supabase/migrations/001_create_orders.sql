-- Run this SQL in your Supabase SQL Editor (https://supabase.com/dashboard/project/rbqlwursrvrfpnstpzvk/sql)

CREATE TABLE IF NOT EXISTS orders (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamptz DEFAULT now(),
  product_name text NOT NULL,
  product_slug text NOT NULL,
  name text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  city text NOT NULL,
  county text NOT NULL,
  quantity integer DEFAULT 1,
  price numeric NOT NULL,
  total_price numeric NOT NULL,
  status text DEFAULT 'new' CHECK (status IN ('new', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  notes text
);

-- Enable RLS
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Allow insert from anon (for order form)
CREATE POLICY "Allow anon insert" ON orders FOR INSERT TO anon WITH CHECK (true);

-- Allow service role full access
CREATE POLICY "Allow service role all" ON orders FOR ALL TO service_role USING (true);
