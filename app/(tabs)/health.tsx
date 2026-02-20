import { StyleSheet, ScrollView, View, Text, Pressable } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function HealthScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* HealthKit連携 */}
      <View style={styles.connectCard}>
        <FontAwesome name="heart" size={32} color="#EF4444" />
        <Text style={styles.connectTitle}>Apple Healthと連携</Text>
        <Text style={styles.connectDescription}>
          睡眠、歩数、心拍数などのデータを自動取得して
          最適な栄養提案に活用します
        </Text>
        <Pressable style={styles.connectButton}>
          <Text style={styles.connectButtonText}>連携する</Text>
        </Pressable>
      </View>

      {/* 今日のデータ */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>今日のデータ</Text>

        <View style={styles.metricsGrid}>
          <MetricCard
            icon="moon-o"
            label="睡眠"
            value="7.5"
            unit="時間"
            status="good"
          />
          <MetricCard
            icon="road"
            label="歩数"
            value="6,543"
            unit="歩"
            status="normal"
          />
          <MetricCard
            icon="heartbeat"
            label="安静時心拍"
            value="62"
            unit="bpm"
            status="good"
          />
          <MetricCard
            icon="line-chart"
            label="HRV"
            value="45"
            unit="ms"
            status="normal"
          />
        </View>
      </View>

      {/* 週間トレンド */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>週間トレンド</Text>
        <View style={styles.trendCard}>
          <View style={styles.trendHeader}>
            <Text style={styles.trendLabel}>睡眠時間</Text>
            <Text style={styles.trendAverage}>平均 7.2時間</Text>
          </View>
          <View style={styles.trendChart}>
            <TrendBar day="月" value={70} />
            <TrendBar day="火" value={85} />
            <TrendBar day="水" value={60} />
            <TrendBar day="木" value={90} />
            <TrendBar day="金" value={75} />
            <TrendBar day="土" value={95} />
            <TrendBar day="日" value={80} />
          </View>
        </View>
      </View>

      {/* 健康スコア */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>健康スコア</Text>
        <View style={styles.scoreCard}>
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreValue}>78</Text>
            <Text style={styles.scoreLabel}>/ 100</Text>
          </View>
          <View style={styles.scoreDetails}>
            <ScoreItem label="睡眠" value={85} />
            <ScoreItem label="活動" value={72} />
            <ScoreItem label="回復" value={80} />
            <ScoreItem label="栄養" value={65} />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

function MetricCard({
  icon,
  label,
  value,
  unit,
  status,
}: {
  icon: React.ComponentProps<typeof FontAwesome>['name'];
  label: string;
  value: string;
  unit: string;
  status: 'good' | 'normal' | 'warning';
}) {
  const statusColors = {
    good: '#10B981',
    normal: '#6B7280',
    warning: '#F59E0B',
  };

  return (
    <View style={styles.metricCard}>
      <FontAwesome name={icon} size={20} color={statusColors[status]} />
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricUnit}>{unit}</Text>
    </View>
  );
}

function TrendBar({ day, value }: { day: string; value: number }) {
  return (
    <View style={styles.trendBarContainer}>
      <View style={[styles.trendBar, { height: `${value}%` }]} />
      <Text style={styles.trendDay}>{day}</Text>
    </View>
  );
}

function ScoreItem({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.scoreItem}>
      <Text style={styles.scoreItemLabel}>{label}</Text>
      <View style={styles.scoreBarContainer}>
        <View style={[styles.scoreBar, { width: `${value}%` }]} />
      </View>
      <Text style={styles.scoreItemValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  connectCard: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    gap: 12,
  },
  connectTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  connectDescription: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  connectButton: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  connectButtonText: {
    color: '#fff',
    fontWeight: '600',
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
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  metricCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    alignItems: 'center',
    gap: 4,
  },
  metricLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  metricUnit: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  trendCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
  trendHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  trendLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  trendAverage: {
    fontSize: 14,
    color: '#6B7280',
  },
  trendChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 100,
  },
  trendBarContainer: {
    alignItems: 'center',
    flex: 1,
  },
  trendBar: {
    width: 24,
    backgroundColor: '#10B981',
    borderRadius: 4,
  },
  trendDay: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 8,
  },
  scoreCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  scoreCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#ECFDF5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  scoreValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#10B981',
  },
  scoreLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  scoreDetails: {
    flex: 1,
    gap: 8,
  },
  scoreItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scoreItemLabel: {
    width: 40,
    fontSize: 12,
    color: '#6B7280',
  },
  scoreBarContainer: {
    flex: 1,
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    marginHorizontal: 8,
  },
  scoreBar: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 3,
  },
  scoreItemValue: {
    width: 30,
    fontSize: 12,
    color: '#374151',
    textAlign: 'right',
  },
});
