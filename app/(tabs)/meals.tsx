import { useState } from 'react';
import { StyleSheet, ScrollView, View, Text, Pressable, Image, Modal, ActivityIndicator, Alert } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useCamera } from '@/hooks/useCamera';
import { analyzeMealImage } from '@/lib/openai';

interface MealData {
  id: string;
  type: string;
  time: string;
  calories: number;
  description: string;
  imageUrl: string | null;
}

export default function MealsScreen() {
  const { image, base64, isLoading, takePhoto, pickImage, clearImage } = useCamera();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [currentBase64, setCurrentBase64] = useState<string | null>(null);

  const [meals, setMeals] = useState<MealData[]>([
    {
      id: '1',
      type: '朝食',
      time: '7:30',
      calories: 420,
      description: 'トースト、目玉焼き、サラダ',
      imageUrl: null,
    },
    {
      id: '2',
      type: '昼食',
      time: '12:15',
      calories: 680,
      description: '鮭弁当、味噌汁',
      imageUrl: null,
    },
  ]);

  const handleTakePhoto = async () => {
    const result = await takePhoto();
    if (result) {
      setCurrentBase64(result.base64);
      setShowAnalysisModal(true);
      await analyzeImageWithAI(result.base64);
    }
  };

  const handlePickImage = async () => {
    const result = await pickImage();
    if (result) {
      setCurrentBase64(result.base64);
      setShowAnalysisModal(true);
      await analyzeImageWithAI(result.base64);
    }
  };

  const analyzeImageWithAI = async (imageBase64: string | null) => {
    setIsAnalyzing(true);
    try {
      if (imageBase64) {
        // 実際のAI分析を実行
        const result = await analyzeMealImage(imageBase64);
        setAnalysisResult(result);
      } else {
        // base64がない場合はデモ用のモック結果を使用
        await new Promise(resolve => setTimeout(resolve, 2000));
        setAnalysisResult({
          foods: [
            { name: '白米', portion: '1膳 (150g)', confidence: 0.95 },
            { name: '焼き鮭', portion: '1切れ (80g)', confidence: 0.92 },
            { name: '味噌汁', portion: '1杯', confidence: 0.88 },
            { name: '漬物', portion: '少々', confidence: 0.75 },
          ],
          nutrition: {
            calories: 520,
            protein_g: 28,
            carbs_g: 65,
            fat_g: 12,
            fiber_g: 3,
          },
          summary: '和食の定番、焼き鮭定食です。タンパク質が豊富で、バランスの良い食事です。',
        });
      }
    } catch (error) {
      console.error('AI analysis error:', error);
      Alert.alert('エラー', '画像の分析中にエラーが発生しました。');
      setShowAnalysisModal(false);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveMeal = () => {
    if (!analysisResult) return;

    const now = new Date();
    const hour = now.getHours();
    let mealType = '間食';
    if (hour >= 5 && hour < 10) mealType = '朝食';
    else if (hour >= 10 && hour < 15) mealType = '昼食';
    else if (hour >= 17 && hour < 21) mealType = '夕食';

    const newMeal: MealData = {
      id: Date.now().toString(),
      type: mealType,
      time: `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`,
      calories: analysisResult.nutrition.calories,
      description: analysisResult.foods.map((f: any) => f.name).join('、'),
      imageUrl: image,
    };

    setMeals([...meals, newMeal]);
    setShowAnalysisModal(false);
    setAnalysisResult(null);
    clearImage();
  };

  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const totalProtein = 45; // TODO: 実際の計算
  const totalCarbs = 150;
  const totalFat = 35;

  return (
    <ScrollView style={styles.container}>
      {/* 食事記録ボタン */}
      <View style={styles.recordButtons}>
        <Pressable style={styles.recordButton} onPress={handleTakePhoto} disabled={isLoading}>
          <FontAwesome name="camera" size={28} color="#fff" />
          <Text style={styles.recordButtonText}>撮影する</Text>
        </Pressable>
        <Pressable style={[styles.recordButton, styles.recordButtonSecondary]} onPress={handlePickImage} disabled={isLoading}>
          <FontAwesome name="image" size={28} color="#10B981" />
          <Text style={[styles.recordButtonText, styles.recordButtonTextSecondary]}>写真を選ぶ</Text>
        </Pressable>
      </View>

      {/* 今日の食事 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>今日の食事</Text>

        {meals.map((meal) => (
          <MealCard key={meal.id} {...meal} />
        ))}

        {meals.length < 3 && (
          <Pressable style={styles.emptyMealCard} onPress={handleTakePhoto}>
            <FontAwesome name="plus-circle" size={24} color="#10B981" />
            <Text style={styles.emptyMealText}>食事を追加</Text>
          </Pressable>
        )}
      </View>

      {/* 栄養サマリー */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>本日の栄養摂取</Text>
        <View style={styles.nutritionSummary}>
          <NutritionItem label="カロリー" value={totalCalories.toLocaleString()} unit="kcal" target="2,000" />
          <NutritionItem label="タンパク質" value={totalProtein.toString()} unit="g" target="60" />
          <NutritionItem label="炭水化物" value={totalCarbs.toString()} unit="g" target="250" />
          <NutritionItem label="脂質" value={totalFat.toString()} unit="g" target="65" />
        </View>
      </View>

      {/* 分析モーダル */}
      <Modal visible={showAnalysisModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {isAnalyzing ? (
              <View style={styles.analyzingContainer}>
                <ActivityIndicator size="large" color="#10B981" />
                <Text style={styles.analyzingText}>AIが分析中...</Text>
                <Text style={styles.analyzingSubtext}>食事の栄養素を計算しています</Text>
              </View>
            ) : analysisResult ? (
              <>
                <Text style={styles.modalTitle}>分析結果</Text>

                {image && (
                  <Image source={{ uri: image }} style={styles.previewImage} />
                )}

                <View style={styles.foodsList}>
                  <Text style={styles.foodsTitle}>検出された食品</Text>
                  {analysisResult.foods.map((food: any, index: number) => (
                    <View key={index} style={styles.foodItem}>
                      <Text style={styles.foodName}>{food.name}</Text>
                      <Text style={styles.foodPortion}>{food.portion}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.nutritionGrid}>
                  <View style={styles.nutritionGridItem}>
                    <Text style={styles.nutritionGridValue}>{analysisResult.nutrition.calories}</Text>
                    <Text style={styles.nutritionGridLabel}>kcal</Text>
                  </View>
                  <View style={styles.nutritionGridItem}>
                    <Text style={styles.nutritionGridValue}>{analysisResult.nutrition.protein_g}g</Text>
                    <Text style={styles.nutritionGridLabel}>タンパク質</Text>
                  </View>
                  <View style={styles.nutritionGridItem}>
                    <Text style={styles.nutritionGridValue}>{analysisResult.nutrition.carbs_g}g</Text>
                    <Text style={styles.nutritionGridLabel}>炭水化物</Text>
                  </View>
                  <View style={styles.nutritionGridItem}>
                    <Text style={styles.nutritionGridValue}>{analysisResult.nutrition.fat_g}g</Text>
                    <Text style={styles.nutritionGridLabel}>脂質</Text>
                  </View>
                </View>

                <Text style={styles.summaryText}>{analysisResult.summary}</Text>

                <View style={styles.modalButtons}>
                  <Pressable style={styles.cancelButton} onPress={() => {
                    setShowAnalysisModal(false);
                    setAnalysisResult(null);
                    clearImage();
                  }}>
                    <Text style={styles.cancelButtonText}>キャンセル</Text>
                  </Pressable>
                  <Pressable style={styles.saveButton} onPress={handleSaveMeal}>
                    <Text style={styles.saveButtonText}>保存する</Text>
                  </Pressable>
                </View>
              </>
            ) : null}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

function MealCard({
  type,
  time,
  calories,
  description,
  imageUrl,
}: {
  type: string;
  time: string;
  calories: number;
  description: string;
  imageUrl: string | null;
}) {
  return (
    <View style={styles.mealCard}>
      {imageUrl ? (
        <Image source={{ uri: imageUrl }} style={styles.mealImage} />
      ) : (
        <View style={styles.mealImagePlaceholder}>
          <FontAwesome name="cutlery" size={20} color="#9CA3AF" />
        </View>
      )}
      <View style={styles.mealInfo}>
        <View style={styles.mealHeader}>
          <Text style={styles.mealType}>{type}</Text>
          <Text style={styles.mealTime}>{time}</Text>
        </View>
        <Text style={styles.mealDescription} numberOfLines={2}>{description}</Text>
        <Text style={styles.mealCalories}>{calories} kcal</Text>
      </View>
    </View>
  );
}

function NutritionItem({
  label,
  value,
  unit,
  target,
}: {
  label: string;
  value: string;
  unit: string;
  target: string;
}) {
  return (
    <View style={styles.nutritionItem}>
      <Text style={styles.nutritionLabel}>{label}</Text>
      <Text style={styles.nutritionValue}>
        {value}
        <Text style={styles.nutritionUnit}> {unit}</Text>
      </Text>
      <Text style={styles.nutritionTarget}>/ {target}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  recordButtons: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  recordButton: {
    flex: 1,
    backgroundColor: '#10B981',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    gap: 8,
  },
  recordButtonSecondary: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#10B981',
  },
  recordButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  recordButtonTextSecondary: {
    color: '#10B981',
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  mealCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    flexDirection: 'row',
    padding: 12,
    marginBottom: 12,
  },
  mealImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  mealImagePlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mealInfo: {
    flex: 1,
    marginLeft: 12,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mealType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  mealTime: {
    fontSize: 14,
    color: '#6B7280',
  },
  mealDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  mealCalories: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
    marginTop: 8,
  },
  emptyMealCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    gap: 8,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#10B981',
  },
  emptyMealText: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: '500',
  },
  nutritionSummary: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  nutritionItem: {
    width: '50%',
    paddingVertical: 8,
  },
  nutritionLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  nutritionValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 4,
  },
  nutritionUnit: {
    fontSize: 14,
    fontWeight: 'normal',
  },
  nutritionTarget: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '90%',
  },
  analyzingContainer: {
    alignItems: 'center',
    padding: 40,
  },
  analyzingText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 16,
  },
  analyzingSubtext: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  previewImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  foodsList: {
    marginBottom: 16,
  },
  foodsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 8,
  },
  foodItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  foodName: {
    fontSize: 16,
    color: '#1F2937',
  },
  foodPortion: {
    fontSize: 14,
    color: '#6B7280',
  },
  nutritionGrid: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  nutritionGridItem: {
    flex: 1,
    alignItems: 'center',
  },
  nutritionGridValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  nutritionGridLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  summaryText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  saveButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#10B981',
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
