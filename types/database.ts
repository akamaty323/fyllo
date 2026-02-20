export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string | null
          display_name: string | null
          birth_date: string | null
          gender: 'male' | 'female' | 'other' | 'prefer_not_to_say' | null
          height_cm: number | null
          weight_kg: number | null
          activity_level: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active' | null
          dietary_restrictions: string[] | null
          health_goals: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email?: string | null
          display_name?: string | null
          birth_date?: string | null
          gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say' | null
          height_cm?: number | null
          weight_kg?: number | null
          activity_level?: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active' | null
          dietary_restrictions?: string[] | null
          health_goals?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string | null
          display_name?: string | null
          birth_date?: string | null
          gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say' | null
          height_cm?: number | null
          weight_kg?: number | null
          activity_level?: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active' | null
          dietary_restrictions?: string[] | null
          health_goals?: string[] | null
          created_at?: string
          updated_at?: string
        }
      }
      health_metrics: {
        Row: {
          id: string
          user_id: string
          date: string
          source: 'apple_health' | 'google_fit' | 'manual'
          sleep_duration_minutes: number | null
          sleep_quality_score: number | null
          steps: number | null
          active_calories: number | null
          resting_heart_rate: number | null
          heart_rate_variability: number | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          date: string
          source: 'apple_health' | 'google_fit' | 'manual'
          sleep_duration_minutes?: number | null
          sleep_quality_score?: number | null
          steps?: number | null
          active_calories?: number | null
          resting_heart_rate?: number | null
          heart_rate_variability?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          date?: string
          source?: 'apple_health' | 'google_fit' | 'manual'
          sleep_duration_minutes?: number | null
          sleep_quality_score?: number | null
          steps?: number | null
          active_calories?: number | null
          resting_heart_rate?: number | null
          heart_rate_variability?: number | null
          created_at?: string
        }
      }
      meals: {
        Row: {
          id: string
          user_id: string
          meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
          recorded_at: string
          image_url: string | null
          ai_analysis: Json | null
          confidence_score: number | null
          calories: number | null
          protein_g: number | null
          carbs_g: number | null
          fat_g: number | null
          fiber_g: number | null
          vitamin_d_ug: number | null
          iron_mg: number | null
          calcium_mg: number | null
          magnesium_mg: number | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
          recorded_at: string
          image_url?: string | null
          ai_analysis?: Json | null
          confidence_score?: number | null
          calories?: number | null
          protein_g?: number | null
          carbs_g?: number | null
          fat_g?: number | null
          fiber_g?: number | null
          vitamin_d_ug?: number | null
          iron_mg?: number | null
          calcium_mg?: number | null
          magnesium_mg?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          meal_type?: 'breakfast' | 'lunch' | 'dinner' | 'snack'
          recorded_at?: string
          image_url?: string | null
          ai_analysis?: Json | null
          confidence_score?: number | null
          calories?: number | null
          protein_g?: number | null
          carbs_g?: number | null
          fat_g?: number | null
          fiber_g?: number | null
          vitamin_d_ug?: number | null
          iron_mg?: number | null
          calcium_mg?: number | null
          magnesium_mg?: number | null
          created_at?: string
        }
      }
      supplements: {
        Row: {
          id: string
          name: string
          brand: string | null
          category: string | null
          ingredients: Json
          amazon_asin: string | null
          affiliate_url: string | null
          price_jpy: number | null
          image_url: string | null
          rating: number | null
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          brand?: string | null
          category?: string | null
          ingredients: Json
          amazon_asin?: string | null
          affiliate_url?: string | null
          price_jpy?: number | null
          image_url?: string | null
          rating?: number | null
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          brand?: string | null
          category?: string | null
          ingredients?: Json
          amazon_asin?: string | null
          affiliate_url?: string | null
          price_jpy?: number | null
          image_url?: string | null
          rating?: number | null
          is_active?: boolean
          created_at?: string
        }
      }
      supplement_recommendations: {
        Row: {
          id: string
          user_id: string
          supplements: Json
          analysis_summary: string | null
          deficiency_indicators: Json | null
          status: 'active' | 'dismissed' | 'purchased'
          generated_at: string
          expires_at: string | null
        }
        Insert: {
          id?: string
          user_id: string
          supplements: Json
          analysis_summary?: string | null
          deficiency_indicators?: Json | null
          status?: 'active' | 'dismissed' | 'purchased'
          generated_at?: string
          expires_at?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          supplements?: Json
          analysis_summary?: string | null
          deficiency_indicators?: Json | null
          status?: 'active' | 'dismissed' | 'purchased'
          generated_at?: string
          expires_at?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
