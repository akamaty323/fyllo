import { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Pressable,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/store/auth';
import type { Database } from '@/types/database';

type Step = 'gender' | 'birthdate' | 'body' | 'activity' | 'goals';
type Gender = Database['public']['Tables']['users']['Update']['gender'];
type ActivityLevel = Database['public']['Tables']['users']['Update']['activity_level'];

const HEALTH_GOALS = [
  { id: 'weight_loss', label: '体重を減らしたい', icon: 'balance-scale' },
  { id: 'muscle_gain', label: '筋肉をつけたい', icon: 'heartbeat' },
  { id: 'energy', label: 'エネルギーを高めたい', icon: 'bolt' },
  { id: 'better_sleep', label: '睡眠の質を改善したい', icon: 'moon-o' },
  { id: 'immunity', label: '免疫力を高めたい', icon: 'shield' },
  { id: 'skin_health', label: '肌の調子を整えたい', icon: 'star' },
];

const ACTIVITY_LEVELS = [
  { id: 'sedentary', label: 'ほとんど運動しない', description: 'デスクワーク中心' },
  { id: 'light', label: '軽い運動', description: '週1-2回の軽い運動' },
  { id: 'moderate', label: '適度な運動', description: '週3-4回の運動' },
  { id: 'active', label: '活発に運動', description: '週5回以上の運動' },
  { id: 'very_active', label: 'ハードな運動', description: '毎日の激しい運動やスポーツ' },
];

export default function OnboardingScreen() {
  const { user } = useAuthStore();
  const [step, setStep] = useState<Step>('gender');
  const [isLoading, setIsLoading] = useState(false);

  const [gender, setGender] = useState<Gender>(null);
  const [birthYear, setBirthYear] = useState('');
  const [birthMonth, setBirthMonth] = useState('');
  const [birthDay, setBirthDay] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>(null);
  const [healthGoals, setHealthGoals] = useState<string[]>([]);

  const toggleGoal = (goalId: string) => {
    setHealthGoals(prev =>
      prev.includes(goalId) ? prev.filter(g => g !== goalId) : [...prev, goalId]
    );
  };

  const handleComplete = async () => {
    if (!user) return;

    setIsLoading(true);
    try {
      const birthDate = birthYear && birthMonth && birthDay
        ? `${birthYear}-${birthMonth.padStart(2, '0')}-${birthDay.padStart(2, '0')}`
        : null;

      const updateData = {
        gender,
        birth_date: birthDate,
        height_cm: height ? parseFloat(height) : null,
        weight_kg: weight ? parseFloat(weight) : null,
        activity_level: activityLevel,
        health_goals: healthGoals,
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { error } = await (supabase as any)
        .from('users')
        .update(updateData)
        .eq('id', user.id);

      if (error) throw error;

      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('エラー', error.message || 'プロフィールの保存に失敗しました');
    } finally {
      setIsLoading(false);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 'gender':
        return gender !== null;
      case 'birthdate':
        return birthYear && birthMonth && birthDay;
      case 'body':
        return height && weight;
      case 'activity':
        return activityLevel !== null;
      case 'goals':
        return healthGoals.length > 0;
      default:
        return false;
    }
  };

  const nextStep = () => {
    const steps: Step[] = ['gender', 'birthdate', 'body', 'activity', 'goals'];
    const currentIndex = steps.indexOf(step);
    if (currentIndex < steps.length - 1) {
      setStep(steps[currentIndex + 1]);
    } else {
      handleComplete();
    }
  };

  const prevStep = () => {
    const steps: Step[] = ['gender', 'birthdate', 'body', 'activity', 'goals'];
    const currentIndex = steps.indexOf(step);
    if (currentIndex > 0) {
      setStep(steps[currentIndex - 1]);
    }
  };

  const stepNumber = ['gender', 'birthdate', 'body', 'activity', 'goals'].indexOf(step) + 1;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {step !== 'gender' && (
          <Pressable style={styles.backButton} onPress={prevStep}>
            <FontAwesome name="arrow-left" size={20} color="#1F2937" />
          </Pressable>
        )}
        <View style={styles.progressContainer}>
          {[1, 2, 3, 4, 5].map(i => (
            <View
              key={i}
              style={[styles.progressDot, i <= stepNumber && styles.progressDotActive]}
            />
          ))}
        </View>
        <Pressable style={styles.skipButton} onPress={() => router.replace('/(tabs)')}>
          <Text style={styles.skipText}>スキップ</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {step === 'gender' && (
          <>
            <Text style={styles.title}>性別を教えてください</Text>
            <Text style={styles.subtitle}>正確な栄養計算のために使用します</Text>
            <View style={styles.optionsContainer}>
              <Pressable
                style={[styles.genderOption, gender === 'male' && styles.optionSelected]}
                onPress={() => setGender('male' as Gender)}
              >
                <FontAwesome
                  name="mars"
                  size={32}
                  color={gender === 'male' ? '#10B981' : '#9CA3AF'}
                />
                <Text style={[styles.genderLabel, gender === 'male' && styles.labelSelected]}>
                  男性
                </Text>
              </Pressable>
              <Pressable
                style={[styles.genderOption, gender === 'female' && styles.optionSelected]}
                onPress={() => setGender('female' as Gender)}
              >
                <FontAwesome
                  name="venus"
                  size={32}
                  color={gender === 'female' ? '#10B981' : '#9CA3AF'}
                />
                <Text style={[styles.genderLabel, gender === 'female' && styles.labelSelected]}>
                  女性
                </Text>
              </Pressable>
              <Pressable
                style={[styles.genderOption, gender === 'other' && styles.optionSelected]}
                onPress={() => setGender('other' as Gender)}
              >
                <FontAwesome
                  name="genderless"
                  size={32}
                  color={gender === 'other' ? '#10B981' : '#9CA3AF'}
                />
                <Text style={[styles.genderLabel, gender === 'other' && styles.labelSelected]}>
                  その他
                </Text>
              </Pressable>
            </View>
          </>
        )}

        {step === 'birthdate' && (
          <>
            <Text style={styles.title}>生年月日を教えてください</Text>
            <Text style={styles.subtitle}>年齢に応じた栄養目標を設定します</Text>
            <View style={styles.dateInputContainer}>
              <TextInput
                style={[styles.dateInput, styles.yearInput]}
                placeholder="1990"
                value={birthYear}
                onChangeText={setBirthYear}
                keyboardType="number-pad"
                maxLength={4}
              />
              <Text style={styles.dateSeparator}>年</Text>
              <TextInput
                style={styles.dateInput}
                placeholder="01"
                value={birthMonth}
                onChangeText={setBirthMonth}
                keyboardType="number-pad"
                maxLength={2}
              />
              <Text style={styles.dateSeparator}>月</Text>
              <TextInput
                style={styles.dateInput}
                placeholder="01"
                value={birthDay}
                onChangeText={setBirthDay}
                keyboardType="number-pad"
                maxLength={2}
              />
              <Text style={styles.dateSeparator}>日</Text>
            </View>
          </>
        )}

        {step === 'body' && (
          <>
            <Text style={styles.title}>身長・体重を教えてください</Text>
            <Text style={styles.subtitle}>基礎代謝量の計算に使用します</Text>
            <View style={styles.bodyInputContainer}>
              <View style={styles.bodyInputRow}>
                <Text style={styles.bodyLabel}>身長</Text>
                <View style={styles.bodyInputWrapper}>
                  <TextInput
                    style={styles.bodyInput}
                    placeholder="170"
                    value={height}
                    onChangeText={setHeight}
                    keyboardType="decimal-pad"
                  />
                  <Text style={styles.bodyUnit}>cm</Text>
                </View>
              </View>
              <View style={styles.bodyInputRow}>
                <Text style={styles.bodyLabel}>体重</Text>
                <View style={styles.bodyInputWrapper}>
                  <TextInput
                    style={styles.bodyInput}
                    placeholder="65"
                    value={weight}
                    onChangeText={setWeight}
                    keyboardType="decimal-pad"
                  />
                  <Text style={styles.bodyUnit}>kg</Text>
                </View>
              </View>
            </View>
          </>
        )}

        {step === 'activity' && (
          <>
            <Text style={styles.title}>活動レベルを教えてください</Text>
            <Text style={styles.subtitle}>1日の消費カロリー計算に使用します</Text>
            <View style={styles.activityContainer}>
              {ACTIVITY_LEVELS.map(level => (
                <Pressable
                  key={level.id}
                  style={[
                    styles.activityOption,
                    activityLevel === level.id && styles.optionSelected,
                  ]}
                  onPress={() => setActivityLevel(level.id as ActivityLevel)}
                >
                  <Text
                    style={[
                      styles.activityLabel,
                      activityLevel === level.id && styles.labelSelected,
                    ]}
                  >
                    {level.label}
                  </Text>
                  <Text style={styles.activityDescription}>{level.description}</Text>
                </Pressable>
              ))}
            </View>
          </>
        )}

        {step === 'goals' && (
          <>
            <Text style={styles.title}>健康目標を選んでください</Text>
            <Text style={styles.subtitle}>複数選択できます</Text>
            <View style={styles.goalsContainer}>
              {HEALTH_GOALS.map(goal => (
                <Pressable
                  key={goal.id}
                  style={[
                    styles.goalOption,
                    healthGoals.includes(goal.id) && styles.optionSelected,
                  ]}
                  onPress={() => toggleGoal(goal.id)}
                >
                  <FontAwesome
                    name={goal.icon as any}
                    size={24}
                    color={healthGoals.includes(goal.id) ? '#10B981' : '#9CA3AF'}
                  />
                  <Text
                    style={[
                      styles.goalLabel,
                      healthGoals.includes(goal.id) && styles.labelSelected,
                    ]}
                  >
                    {goal.label}
                  </Text>
                  {healthGoals.includes(goal.id) && (
                    <FontAwesome name="check-circle" size={20} color="#10B981" />
                  )}
                </Pressable>
              ))}
            </View>
          </>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={[styles.nextButton, !canProceed() && styles.nextButtonDisabled]}
          onPress={nextStep}
          disabled={!canProceed() || isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.nextButtonText}>
              {step === 'goals' ? '完了' : '次へ'}
            </Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E5E7EB',
  },
  progressDotActive: {
    backgroundColor: '#10B981',
  },
  skipButton: {
    padding: 8,
  },
  skipText: {
    color: '#6B7280',
    fontSize: 14,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 32,
  },
  optionsContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  genderOption: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    gap: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionSelected: {
    borderColor: '#10B981',
    backgroundColor: '#ECFDF5',
  },
  genderLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  labelSelected: {
    color: '#10B981',
  },
  dateInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dateInput: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    fontSize: 18,
    textAlign: 'center',
    minWidth: 60,
  },
  yearInput: {
    minWidth: 80,
  },
  dateSeparator: {
    fontSize: 16,
    color: '#6B7280',
  },
  bodyInputContainer: {
    gap: 24,
  },
  bodyInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bodyLabel: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '500',
  },
  bodyInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bodyInput: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    fontSize: 18,
    textAlign: 'center',
    minWidth: 100,
  },
  bodyUnit: {
    fontSize: 16,
    color: '#6B7280',
  },
  activityContainer: {
    gap: 12,
  },
  activityOption: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activityLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  activityDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  goalsContainer: {
    gap: 12,
  },
  goalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    gap: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  goalLabel: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
  },
  nextButton: {
    backgroundColor: '#10B981',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  nextButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
