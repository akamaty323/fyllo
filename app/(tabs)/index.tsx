import { StyleSheet, ScrollView, View, Text, Pressable } from 'react-native';
import { Link } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* 今日のサマリー */}
      <View style={styles.summaryCard}>
        <Text style={styles.greeting}>おはようございます</Text>
        <Text style={styles.date}>2月21日（金）</Text>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>1,234</Text>
            <Text style={styles.statLabel}>kcal</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>7.5</Text>
            <Text style={styles.statLabel}>時間睡眠</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>6,543</Text>
            <Text style={styles.statLabel}>歩</Text>
          </View>
        </View>
      </View>

      {/* 栄養バランス */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>今日の栄養バランス</Text>
        <View style={styles.nutritionCard}>
          <NutrientBar label="タンパク質" value={45} max={60} color="#3B82F6" />
          <NutrientBar label="炭水化物" value={180} max={250} color="#F59E0B" />
          <NutrientBar label="脂質" value={40} max={65} color="#EF4444" />
          <NutrientBar label="食物繊維" value={12} max={20} color="#10B981" />
        </View>
      </View>

      {/* 不足している栄養素 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>不足気味の栄養素</Text>
        <View style={styles.deficiencyCard}>
          <DeficiencyItem nutrient="ビタミンD" percentage={35} />
          <DeficiencyItem nutrient="鉄分" percentage={50} />
          <DeficiencyItem nutrient="マグネシウム" percentage={60} />
        </View>
        <Link href="/(tabs)/supplements" asChild>
          <Pressable style={styles.supplementButton}>
            <FontAwesome name="leaf" size={16} color="#fff" />
            <Text style={styles.supplementButtonText}>おすすめサプリを見る</Text>
          </Pressable>
        </Link>
      </View>

      {/* クイックアクション */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>クイックアクション</Text>
        <View style={styles.actionRow}>
          <Link href="/(tabs)/meals" asChild>
            <Pressable style={styles.actionButton}>
              <FontAwesome name="camera" size={24} color="#10B981" />
              <Text style={styles.actionText}>食事を記録</Text>
            </Pressable>
          </Link>
          <Link href="/(tabs)/health" asChild>
            <Pressable style={styles.actionButton}>
              <FontAwesome name="heartbeat" size={24} color="#EF4444" />
              <Text style={styles.actionText}>健康データ</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}

function NutrientBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const percentage = Math.min((value / max) * 100, 100);
  return (
    <View style={styles.nutrientRow}>
      <Text style={styles.nutrientLabel}>{label}</Text>
      <View style={styles.barContainer}>
        <View style={[styles.bar, { width: `${percentage}%`, backgroundColor: color }]} />
      </View>
      <Text style={styles.nutrientValue}>{value}g</Text>
    </View>
  );
}

function DeficiencyItem({ nutrient, percentage }: { nutrient: string; percentage: number }) {
  return (
    <View style={styles.deficiencyRow}>
      <Text style={styles.deficiencyNutrient}>{nutrient}</Text>
      <View style={styles.deficiencyBarContainer}>
        <View style={[styles.deficiencyBar, { width: `${percentage}%` }]} />
      </View>
      <Text style={styles.deficiencyPercentage}>{percentage}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  summaryCard: {
    backgroundColor: '#10B981',
    padding: 24,
    margin: 16,
    borderRadius: 16,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  date: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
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
  nutritionCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  nutrientRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nutrientLabel: {
    width: 80,
    fontSize: 14,
    color: '#6B7280',
  },
  barContainer: {
    flex: 1,
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginHorizontal: 12,
  },
  bar: {
    height: '100%',
    borderRadius: 4,
  },
  nutrientValue: {
    width: 50,
    textAlign: 'right',
    fontSize: 14,
    color: '#374151',
  },
  deficiencyCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  deficiencyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deficiencyNutrient: {
    width: 100,
    fontSize: 14,
    color: '#6B7280',
  },
  deficiencyBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: '#FEE2E2',
    borderRadius: 4,
    marginHorizontal: 12,
  },
  deficiencyBar: {
    height: '100%',
    backgroundColor: '#EF4444',
    borderRadius: 4,
  },
  deficiencyPercentage: {
    width: 40,
    textAlign: 'right',
    fontSize: 14,
    color: '#EF4444',
    fontWeight: '600',
  },
  supplementButton: {
    backgroundColor: '#10B981',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 12,
    marginTop: 12,
    gap: 8,
  },
  supplementButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
  },
  actionText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
});
