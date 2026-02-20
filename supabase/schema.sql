-- Fyllo Database Schema
-- Run this in Supabase SQL Editor

-- Note: pgcrypto is enabled by default in Supabase, providing gen_random_uuid()

-- ============================================
-- Users
-- ============================================
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE,
  display_name TEXT,
  birth_date DATE,
  gender TEXT CHECK (gender IN ('male', 'female', 'other', 'prefer_not_to_say')),
  height_cm NUMERIC(5,2),
  weight_kg NUMERIC(5,2),
  activity_level TEXT CHECK (activity_level IN ('sedentary', 'light', 'moderate', 'active', 'very_active')),
  dietary_restrictions JSONB DEFAULT '[]',
  health_goals JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- Health Metrics (Daily)
-- ============================================
CREATE TABLE health_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  source TEXT CHECK (source IN ('apple_health', 'google_fit', 'manual')),

  -- Sleep
  sleep_duration_minutes INT,
  sleep_quality_score NUMERIC(3,2),
  deep_sleep_minutes INT,
  rem_sleep_minutes INT,

  -- Activity
  steps INT,
  active_calories INT,
  exercise_minutes INT,

  -- Heart
  resting_heart_rate INT,
  heart_rate_variability NUMERIC(5,2),

  -- Stress
  stress_score NUMERIC(3,2),

  raw_data JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(user_id, date, source)
);

-- ============================================
-- Meals
-- ============================================
CREATE TABLE meals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  meal_type TEXT CHECK (meal_type IN ('breakfast', 'lunch', 'dinner', 'snack')),
  recorded_at TIMESTAMPTZ NOT NULL,
  image_url TEXT,

  -- AI Analysis
  ai_analysis JSONB,
  confidence_score NUMERIC(3,2),

  -- Macros
  calories INT,
  protein_g NUMERIC(6,2),
  carbs_g NUMERIC(6,2),
  fat_g NUMERIC(6,2),
  fiber_g NUMERIC(6,2),

  -- Vitamins & Minerals
  vitamin_a_ug NUMERIC(8,2),
  vitamin_c_mg NUMERIC(8,2),
  vitamin_d_ug NUMERIC(8,2),
  vitamin_b12_ug NUMERIC(8,2),
  iron_mg NUMERIC(8,2),
  calcium_mg NUMERIC(8,2),
  magnesium_mg NUMERIC(8,2),
  zinc_mg NUMERIC(8,2),

  user_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- Supplements Master
-- ============================================
CREATE TABLE supplements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  brand TEXT,
  category TEXT,
  ingredients JSONB NOT NULL,

  -- Affiliate
  amazon_asin TEXT,
  affiliate_url TEXT,
  price_jpy INT,

  -- Meta
  description TEXT,
  image_url TEXT,
  rating NUMERIC(2,1),
  review_count INT,

  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- Supplement Recommendations
-- ============================================
CREATE TABLE supplement_recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  supplements JSONB NOT NULL,
  analysis_summary TEXT,
  deficiency_indicators JSONB,
  health_data_snapshot JSONB,

  status TEXT CHECK (status IN ('active', 'dismissed', 'purchased')) DEFAULT 'active',

  generated_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ
);

-- ============================================
-- Affiliate Clicks
-- ============================================
CREATE TABLE affiliate_clicks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  supplement_id UUID REFERENCES supplements(id),
  recommendation_id UUID REFERENCES supplement_recommendations(id),
  affiliate_url TEXT NOT NULL,
  clicked_at TIMESTAMPTZ DEFAULT NOW(),
  conversion_status TEXT CHECK (conversion_status IN ('clicked', 'converted', 'unknown')) DEFAULT 'clicked'
);

-- ============================================
-- Indexes
-- ============================================
CREATE INDEX idx_health_metrics_user_date ON health_metrics(user_id, date DESC);
CREATE INDEX idx_meals_user_recorded ON meals(user_id, recorded_at DESC);
CREATE INDEX idx_recommendations_user_status ON supplement_recommendations(user_id, status);

-- ============================================
-- Row Level Security
-- ============================================
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE supplement_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE affiliate_clicks ENABLE ROW LEVEL SECURITY;

-- Users can only access their own data
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view own health metrics" ON health_metrics
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own meals" ON meals
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own recommendations" ON supplement_recommendations
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own affiliate clicks" ON affiliate_clicks
  FOR ALL USING (auth.uid() = user_id);

-- Supplements are public read
CREATE POLICY "Anyone can view supplements" ON supplements
  FOR SELECT USING (true);

-- ============================================
-- Functions
-- ============================================

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER supplements_updated_at
  BEFORE UPDATE ON supplements
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Create user profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO users (id, email)
  VALUES (NEW.id, NEW.email);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
