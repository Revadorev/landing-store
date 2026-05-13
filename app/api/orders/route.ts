import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { name, phone, address, city, county, product_name, product_slug, price, total_price, quantity, notes } = body

    // Validate required fields
    const missing: string[] = []
    if (!name?.trim()) missing.push('name')
    if (!phone?.trim()) missing.push('phone')
    if (!address?.trim()) missing.push('address')
    if (!city?.trim()) missing.push('city')
    if (!county?.trim()) missing.push('county')
    if (!product_name?.trim()) missing.push('product_name')
    if (!product_slug?.trim()) missing.push('product_slug')
    if (price == null) missing.push('price')
    if (total_price == null) missing.push('total_price')

    if (missing.length > 0) {
      return NextResponse.json(
        { error: `Missing required fields: ${missing.join(', ')}` },
        { status: 400 }
      )
    }

    const { data, error } = await supabaseAdmin
      .from('orders')
      .insert({
        name: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        county: county.trim(),
        product_name: product_name.trim(),
        product_slug: product_slug.trim(),
        price: Number(price),
        total_price: Number(total_price),
        quantity: Number(quantity) || 1,
        notes: notes?.trim() || null,
        status: 'new',
      })
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({ error: 'Failed to save order' }, { status: 500 })
    }

    return NextResponse.json({ success: true, order: data }, { status: 201 })
  } catch (err) {
    console.error('API error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
