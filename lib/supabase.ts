import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Product = {
  id: number
  created_at: string
  title: string
  description: string | null
  price: number
  image_url: string | null
  category: string | null
  type: 'sale' | 'rent' | 'exchange'
}