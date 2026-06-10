import { createClient } from '@supabase/supabase-js'

// ──────────────────────────────────────────────
// Database types (mirrors supabase/migrations)
// ──────────────────────────────────────────────

export interface Customer {
  id: string
  name: string
  phone: string
  email: string
  notes: string
  created_at: string
  updated_at: string
}

export interface Booking {
  id: string
  customer_id: string
  scheduled_at: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  service_type: string
  notes: string
  created_at: string
  updated_at: string
  customers?: Customer // joined via `*, customers(*)`
}

export interface CallLog {
  id: string
  caller_number: string
  transcript: string
  summary: string
  sentiment: string
  duration: number
  customer_id: string | null
  sms_status: 'pending' | 'sent' | 'failed' | 'skipped'
  sms_sent_at: string | null
  sms_body: string
  created_at: string
}

// ──────────────────────────────────────────────
// Client setup
// ──────────────────────────────────────────────

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    '[supabase] Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. ' +
    'Copy .env.example to .env.local and fill in your Supabase project values.'
  )
}

export const supabase = createClient<{
  public: {
    Tables: {
      customers: { Row: Customer; Insert: Omit<Customer, 'id' | 'created_at' | 'updated_at'>; Update: Partial<Customer> }
      bookings:  { Row: Booking;  Insert: Omit<Booking, 'id' | 'created_at' | 'updated_at'>; Update: Partial<Booking> }
      call_logs: { Row: CallLog;  Insert: Omit<CallLog, 'id' | 'created_at'>; Update: Partial<CallLog> }
    }
  }
}>(supabaseUrl || '', supabaseAnonKey || '')

// ──────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────

/** Fetch today's call logs (ordered newest-first) */
export async function getRecentCalls(limit = 50): Promise<CallLog[]> {
  const { data } = await supabase
    .from('call_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit)
  return data ?? []
}

/** Fetch upcoming bookings with customer info */
export async function getUpcomingBookings(limit = 20): Promise<Booking[]> {
  const { data } = await supabase
    .from('bookings')
    .select('*, customers(*)')
    .gte('scheduled_at', new Date().toISOString())
    .order('scheduled_at', { ascending: true })
    .limit(limit)
  return data ?? []
}

/** Find or create a customer by phone number */
export async function findOrCreateCustomer(phone: string, name = ''): Promise<Customer | null> {
  // Try to find existing
  const { data: existing } = await supabase
    .from('customers')
    .select('*')
    .eq('phone', phone)
    .single()

  if (existing) return existing

  // Create new
  const { data } = await supabase
    .from('customers')
    .insert({ phone, name })
    .select()
    .single()

  return data
}
