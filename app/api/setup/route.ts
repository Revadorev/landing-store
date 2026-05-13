import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

const SETUP_SECRET = process.env.SETUP_SECRET || 'setup-secret-change-me'

export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get('secret')

  if (secret !== SETUP_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const sql = `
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
    ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
    DO $$ BEGIN
      IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'orders' AND policyname = 'Allow anon insert') THEN
        CREATE POLICY "Allow anon insert" ON orders FOR INSERT TO anon WITH CHECK (true);
      END IF;
    END $$;
    DO $$ BEGIN
      IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'orders' AND policyname = 'Allow service role all') THEN
        CREATE POLICY "Allow service role all" ON orders FOR ALL TO service_role USING (true);
      END IF;
    END $$;
  `

  // Note: supabase-js doesn't support raw SQL directly
  // This endpoint is a placeholder - run the migration via Supabase dashboard
  return NextResponse.json({
    message: 'Run this SQL in your Supabase SQL editor',
    sql,
  })
}
