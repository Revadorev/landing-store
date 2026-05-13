import { NextRequest, NextResponse } from 'next/server'
import { Pool } from 'pg'

const SETUP_SECRET = process.env.SETUP_SECRET || 'setup-secret-change-me'

export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get('secret')

  if (secret !== SETUP_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Build connection string from Supabase URL
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const projectRef = supabaseUrl.replace('https://', '').replace('.supabase.co', '')
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

  const pool = new Pool({
    host: `db.${projectRef}.supabase.co`,
    port: 5432,
    database: 'postgres',
    user: 'postgres',
    password: serviceKey,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 10000,
  })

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

  try {
    const client = await pool.connect()
    await client.query(sql)
    client.release()
    await pool.end()
    return NextResponse.json({ success: true, message: 'Orders table created successfully' })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ error: message, sql }, { status: 500 })
  }
}

export async function GET() {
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
CREATE POLICY "Allow anon insert" ON orders FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Allow service role all" ON orders FOR ALL TO service_role USING (true);`

  return NextResponse.json({
    message: 'Run this SQL in your Supabase SQL Editor',
    url: 'https://supabase.com/dashboard/project/rbqlwursrvrfpnstpzvk/sql',
    sql,
  })
}
