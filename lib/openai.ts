const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY;

interface NutritionAnalysis {
  foods: Array<{
    name: string;
    portion: string;
    confidence: number;
  }>;
  nutrition: {
    calories: number;
    protein_g: number;
    carbs_g: number;
    fat_g: number;
    fiber_g: number;
    vitamin_d_ug: number;
    iron_mg: number;
    calcium_mg: number;
    magnesium_mg: number;
  };
  summary: string;
}

export async function analyzeMealImage(base64Image: string): Promise<NutritionAnalysis> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `あなたは栄養分析の専門家です。食事の写真を分析して、含まれる食品と栄養素を推定してください。

回答は必ず以下のJSON形式で返してください：
{
  "foods": [
    {"name": "食品名", "portion": "量の目安", "confidence": 0.0-1.0}
  ],
  "nutrition": {
    "calories": 数値,
    "protein_g": 数値,
    "carbs_g": 数値,
    "fat_g": 数値,
    "fiber_g": 数値,
    "vitamin_d_ug": 数値,
    "iron_mg": 数値,
    "calcium_mg": 数値,
    "magnesium_mg": 数値
  },
  "summary": "分析サマリー（日本語で1-2文）"
}`,
        },
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'この食事の写真を分析して、含まれる食品と栄養素を教えてください。',
            },
            {
              type: 'image_url',
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`,
              },
            },
          ],
        },
      ],
      max_tokens: 1000,
      response_format: { type: 'json_object' },
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content;

  if (!content) {
    throw new Error('No response from OpenAI');
  }

  return JSON.parse(content) as NutritionAnalysis;
}

export async function generateSupplementRecommendation(
  nutritionData: {
    averageNutrition: Record<string, number>;
    healthMetrics: Record<string, number>;
    userProfile: {
      age: number;
      gender: string;
      activityLevel: string;
      healthGoals: string[];
    };
  }
): Promise<{
  recommendations: Array<{
    nutrient: string;
    deficiencyLevel: 'high' | 'medium' | 'low';
    reason: string;
    suggestedSupplement: string;
    dosage: string;
  }>;
  summary: string;
}> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `あなたは栄養学の専門家です。ユーザーの食事データと健康データを分析し、不足している栄養素とおすすめのサプリメントを提案してください。

回答は必ず以下のJSON形式で返してください：
{
  "recommendations": [
    {
      "nutrient": "栄養素名",
      "deficiencyLevel": "high" | "medium" | "low",
      "reason": "不足の理由（日本語で簡潔に）",
      "suggestedSupplement": "推奨サプリメント名",
      "dosage": "推奨摂取量"
    }
  ],
  "summary": "全体的なアドバイス（日本語で2-3文）"
}`,
        },
        {
          role: 'user',
          content: JSON.stringify(nutritionData),
        },
      ],
      max_tokens: 1500,
      response_format: { type: 'json_object' },
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.status}`);
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content;

  if (!content) {
    throw new Error('No response from OpenAI');
  }

  return JSON.parse(content);
}
