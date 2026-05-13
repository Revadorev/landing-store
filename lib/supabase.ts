import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

export type Order = {
  id: string
  created_at: string
  product_name: string
  product_slug: string
  name: string
  phone: string
  address: string
  city: string
  county: string
  quantity: number
  price: number
  total_price: number
  status: 'new' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  notes: string | null
}
