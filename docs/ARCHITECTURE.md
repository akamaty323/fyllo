# Fyllo 技術アーキテクチャ

## システム構成図

```
┌─────────────────────────────────────────────────────────────┐
│                    React Native (Expo)                       │
│  ┌──────────┐  ┌──────────────┐  ┌──────────────────────┐   │
│  │  Camera  │  │  HealthKit   │  │    Google Fit        │   │
│  └────┬─────┘  └──────┬───────┘  └──────────┬───────────┘   │
└───────┼───────────────┼─────────────────────┼───────────────┘
        │               │                     │
        ▼               ▼                     ▼
┌─────────────────────────────────────────────────────────────┐
│                     Supabase Edge Functions                  │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────┐    │
│  │  Auth        │  │  REST API    │  │   Storage       │    │
│  └──────────────┘  └──────────────┘  └─────────────────┘    │
└─────────────────────────────┬───────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
┌──────────────┐    ┌────────────────┐    ┌────────────────┐
│  PostgreSQL  │    │  GPT-4o Vision │    │  Claude Sonnet │
│  + pgvector  │    │  (食事認識)    │    │  (サプリ推論)  │
└──────────────┘    └────────────────┘    └────────────────┘
```

---

## データモデル

### users
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email TEXT UNIQUE,
    display_name TEXT,
    birth_date DATE,
    gender TEXT,
    height_cm NUMERIC(5,2),
    weight_kg NUMERIC(5,2),
    activity_level TEXT,
    dietary_restrictions JSONB DEFAULT '[]',
    health_goals JSONB DEFAULT '[]',
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### health_metrics (日次)
```sql
CREATE TABLE health_metrics (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    date DATE NOT NULL,
    source TEXT, -- apple_health, google_fit
    sleep_duration_minutes INT,
    steps INT,
    resting_heart_rate INT,
    heart_rate_variability NUMERIC(5,2),
    UNIQUE(user_id, date, source)
);
```

### meals
```sql
CREATE TABLE meals (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    meal_type TEXT, -- breakfast, lunch, dinner, snack
    recorded_at TIMESTAMPTZ,
    image_url TEXT,
    ai_analysis JSONB,
    calories INT,
    protein_g NUMERIC(6,2),
    carbs_g NUMERIC(6,2),
    fat_g NUMERIC(6,2),
    -- ビタミン・ミネラル
    vitamin_d_ug NUMERIC(8,2),
    iron_mg NUMERIC(8,2),
    calcium_mg NUMERIC(8,2),
    magnesium_mg NUMERIC(8,2)
);
```

### supplements
```sql
CREATE TABLE supplements (
    id UUID PRIMARY KEY,
    name TEXT NOT NULL,
    brand TEXT,
    category TEXT,
    ingredients JSONB NOT NULL,
    amazon_asin TEXT,
    affiliate_url TEXT,
    price_jpy INT,
    embedding VECTOR(1536)
);
```

### supplement_recommendations
```sql
CREATE TABLE supplement_recommendations (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    supplements JSONB NOT NULL,
    analysis_summary TEXT,
    deficiency_indicators JSONB,
    generated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## AI処理フロー

### 食事認識
```
1. ユーザーが食事写真を撮影
2. Supabase Storage にアップロード
3. Edge Function が GPT-4o Vision API を呼び出し
4. 認識結果（食品リスト + 栄養素推定）をDB保存
```

### サプリ提案
```
1. 日次バッチで health_metrics + meals を集計
2. 不足栄養素を算出
3. Claude Sonnet で最適サプリを推論
4. pgvector でサプリ検索
5. 提案結果を supplement_recommendations に保存
```

---

## MVP開発計画（6週間）

### Week 1-2: 基盤
- Expo プロジェクト初期化
- Supabase 設定
- 認証フロー（Apple/Google Sign-in）
- 基本画面構成

### Week 3-4: 食事記録
- カメラ撮影UI
- GPT-4o Vision 連携
- 栄養分析結果表示
- 食事履歴カレンダー

### Week 5-6: HealthKit + サプリ提案
- Apple HealthKit 連携
- 健康データ同期
- サプリ提案ロジック
- アフィリエイトリンク

---

## コスト試算

### 〜1000 MAU
| サービス | 月額 |
|----------|------|
| Supabase Free | $0 |
| GPT-4o Vision (3回/日/ユーザー) | ~$60 |
| Claude Sonnet (週1回/ユーザー) | ~$10 |
| **合計** | **~$70** |

### 〜5000 MAU
| サービス | 月額 |
|----------|------|
| Supabase Pro | $25 |
| GPT-4o Vision | ~$300 |
| Claude Sonnet | ~$50 |
| **合計** | **~$375** |
