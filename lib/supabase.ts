import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/types/database'

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || ''

// Check if we're in a browser/native environment (not Node.js SSR)
const isClient = typeof window !== 'undefined'

// Lazy load AsyncStorage only on client
const getStorage = () => {
  if (isClient) {
    // Dynamic import to avoid SSR issues
    const AsyncStorage = require('@react-native-async-storage/async-storage').default
    return AsyncStorage
  }
  return undefined
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: getStorage(),
    autoRefreshToken: isClient,
    persistSession: isClient,
    detectSessionInUrl: false,
  },
})
