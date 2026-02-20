import { StyleSheet, ScrollView, View, Text, Pressable, Linking } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function SupplementsScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* 提案サマリー */}
      <View style={styles.summaryCard}>
        <FontAwesome name="lightbulb-o" size={24} color="#F59E0B" />
        <Text style={styles.summaryTitle}>あなたへのおすすめ</Text>
        <Text style={styles.summaryDescription}>
          過去7日間の食事と健康データから
          不足している栄養素を分析しました
        </Text>
      </View>

      {/* 優先度の高いサプリ */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>優先度: 高</Text>

        <SupplementCard
          name="ビタミンD3"
          brand="Nature Made"
          reason="日照不足と睡眠データから推定される不足"
          dosage="2000 IU / 日"
          price={1480}
          priority="high"
        />

        <SupplementCard
          name="マグネシウム"
          brand="NOW Foods"
          reason="心拍変動(HRV)の低下傾向から推奨"
          dosage="400mg / 日"
          price={1280}
          priority="high"
        />
      </View>

      {/* 優先度中 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>優先度: 中</Text>

        <SupplementCard
          name="鉄分"
          brand="DHC"
          reason="食事からの摂取量が目標の50%程度"
          dosage="15mg / 日"
          price={980}
          priority="medium"
        />

        <SupplementCard
          name="オメガ3"
          brand="Nordic Naturals"
          reason="魚の摂取頻度が週1回未満"
          dosage="1000mg / 日"
          price={2480}
          priority="medium"
        />
      </View>

      {/* 分析詳細 */}
      <View style={styles.section}>
        <Pressable style={styles.analysisButton}>
          <FontAwesome name="bar-chart" size={16} color="#10B981" />
          <Text style={styles.analysisButtonText}>詳細な分析を見る</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

function SupplementCard({
  name,
  brand,
  reason,
  dosage,
  price,
  priority,
}: {
  name: string;
  brand: string;
  reason: string;
  dosage: string;
  price: number;
  priority: 'high' | 'medium' | 'low';
}) {
  const priorityColors = {
    high: '#EF4444',
    medium: '#F59E0B',
    low: '#6B7280',
  };

  return (
    <View style={styles.supplementCard}>
      <View style={styles.supplementHeader}>
        <View>
          <Text style={styles.supplementName}>{name}</Text>
          <Text style={styles.supplementBrand}>{brand}</Text>
        </View>
        <View style={[styles.priorityBadge, { backgroundColor: priorityColors[priority] + '20' }]}>
          <View style={[styles.priorityDot, { backgroundColor: priorityColors[priority] }]} />
          <Text style={[styles.priorityText, { color: priorityColors[priority] }]}>
            {priority === 'high' ? '高' : priority === 'medium' ? '中' : '低'}
          </Text>
        </View>
      </View>

      <Text style={styles.supplementReason}>{reason}</Text>

      <View style={styles.supplementDetails}>
        <View style={styles.dosageContainer}>
          <FontAwesome name="clock-o" size={14} color="#6B7280" />
          <Text style={styles.dosageText}>{dosage}</Text>
        </View>
        <Text style={styles.priceText}>¥{price.toLocaleString()}</Text>
      </View>

      <Pressable
        style={styles.purchaseButton}
        onPress={() => Linking.openURL('https://amazon.co.jp')}
      >
        <FontAwesome name="shopping-cart" size={14} color="#fff" />
        <Text style={styles.purchaseButtonText}>Amazonで購入</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  summaryCard: {
    backgroundColor: '#FFFBEB',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#92400E',
  },
  summaryDescription: {
    fontSize: 14,
    color: '#A16207',
    textAlign: 'center',
    lineHeight: 20,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  supplementCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  supplementHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  supplementName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  supplementBrand: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  priorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  priorityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
  },
  supplementReason: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 12,
    lineHeight: 20,
  },
  supplementDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  dosageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dosageText: {
    fontSize: 14,
    color: '#6B7280',
  },
  priceText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  purchaseButton: {
    backgroundColor: '#10B981',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
    gap: 8,
  },
  purchaseButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  analysisButton: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
    borderWidth: 1,
    borderColor: '#10B981',
  },
  analysisButtonText: {
    color: '#10B981',
    fontWeight: '600',
  },
});
