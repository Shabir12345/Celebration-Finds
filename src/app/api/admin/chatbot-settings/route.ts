import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

const SETTINGS_ID = '00000000-0000-0000-0000-000000000001'

const DEFAULT_SETTINGS = {
  id: SETTINGS_ID,
  bot_name: 'Celeste',
  greeting_message: 'Your personal gifting assistant is ready to help.',
  is_enabled: true,
  include_products: true,
  system_prompt: 'You are Celeste, a helpful gifting assistant for Celebration Finds.',
}

// GET — fetch current chatbot settings
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('chatbot_settings')
      .select('*')
      .eq('id', SETTINGS_ID)
      .single()

    if (error || !data) {
      return NextResponse.json(DEFAULT_SETTINGS)
    }

    return NextResponse.json(data)
  } catch (err) {
    console.warn('GET chatbot settings: returning defaults', err)
    return NextResponse.json(DEFAULT_SETTINGS)
  }
}

// PUT — update chatbot settings
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json()
    const { bot_name, greeting_message, system_prompt, is_enabled, include_products } = body

    const { data, error } = await supabase
      .from('chatbot_settings')
      .update({
        ...(bot_name !== undefined && { bot_name }),
        ...(greeting_message !== undefined && { greeting_message }),
        ...(system_prompt !== undefined && { system_prompt }),
        ...(is_enabled !== undefined && { is_enabled }),
        ...(include_products !== undefined && { include_products }),
        updated_at: new Date().toISOString(),
      })
      .eq('id', SETTINGS_ID)
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(data)
  } catch (err) {
    console.error('PUT chatbot settings error:', err)
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 })
  }
}
