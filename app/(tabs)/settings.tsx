import { StyleSheet, ScrollView, View, Text, Pressable, Switch, Alert } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from 'react';
import { router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/store/auth';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [healthSync, setHealthSync] = useState(false);
  const { user } = useAuthStore();

  const handleLogout = async () => {
    Alert.alert(
      'ログアウト',
      'ログアウトしてもよろしいですか？',
      [
        { text: 'キャンセル', style: 'cancel' },
        {
          text: 'ログアウト',
          style: 'destructive',
          onPress: async () => {
            await supabase.auth.signOut();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* プロフィール */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <FontAwesome name="user" size={32} color="#6B7280" />
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>
            {user?.email?.split('@')[0] || 'ゲストユーザー'}
          </Text>
          <Text style={styles.profileEmail}>
            {user?.email || 'ログインして同期'}
          </Text>
        </View>
        <Pressable style={styles.editButton}>
          <FontAwesome name="pencil" size={16} color="#10B981" />
        </Pressable>
      </View>

      {/* 基本設定 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>基本設定</Text>
        <View style={styles.settingsCard}>
          <SettingsRow
            icon="bell"
            label="通知"
            value={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ true: '#10B981' }}
              />
            }
          />
          <SettingsRow
            icon="heart"
            label="Apple Health連携"
            value={
              <Switch
                value={healthSync}
                onValueChange={setHealthSync}
                trackColor={{ true: '#10B981' }}
              />
            }
          />
          <SettingsRow
            icon="bullseye"
            label="健康目標"
            value={<Text style={styles.settingsValue}>エネルギー向上</Text>}
            showArrow
          />
          <SettingsRow
            icon="cutlery"
            label="食事制限"
            value={<Text style={styles.settingsValue}>なし</Text>}
            showArrow
          />
        </View>
      </View>

      {/* 身体情報 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>身体情報</Text>
        <View style={styles.settingsCard}>
          <SettingsRow
            icon="user"
            label="性別"
            value={<Text style={styles.settingsValue}>男性</Text>}
            showArrow
          />
          <SettingsRow
            icon="calendar"
            label="生年月日"
            value={<Text style={styles.settingsValue}>1985/01/01</Text>}
            showArrow
          />
          <SettingsRow
            icon="arrows-v"
            label="身長"
            value={<Text style={styles.settingsValue}>170 cm</Text>}
            showArrow
          />
          <SettingsRow
            icon="balance-scale"
            label="体重"
            value={<Text style={styles.settingsValue}>65 kg</Text>}
            showArrow
          />
          <SettingsRow
            icon="flash"
            label="活動レベル"
            value={<Text style={styles.settingsValue}>普通</Text>}
            showArrow
          />
        </View>
      </View>

      {/* その他 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>その他</Text>
        <View style={styles.settingsCard}>
          <SettingsRow
            icon="question-circle"
            label="ヘルプ"
            showArrow
          />
          <SettingsRow
            icon="shield"
            label="プライバシーポリシー"
            showArrow
          />
          <SettingsRow
            icon="file-text"
            label="利用規約"
            showArrow
          />
          <SettingsRow
            icon="info-circle"
            label="バージョン"
            value={<Text style={styles.settingsValue}>0.1.0</Text>}
          />
        </View>
      </View>

      {/* ログアウト */}
      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <FontAwesome name="sign-out" size={16} color="#EF4444" />
        <Text style={styles.logoutText}>ログアウト</Text>
      </Pressable>
    </ScrollView>
  );
}

function SettingsRow({
  icon,
  label,
  value,
  showArrow,
}: {
  icon: React.ComponentProps<typeof FontAwesome>['name'];
  label: string;
  value?: React.ReactNode;
  showArrow?: boolean;
}) {
  return (
    <Pressable style={styles.settingsRow}>
      <FontAwesome name={icon} size={18} color="#6B7280" style={styles.settingsIcon} />
      <Text style={styles.settingsLabel}>{label}</Text>
      {value}
      {showArrow && (
        <FontAwesome name="chevron-right" size={14} color="#9CA3AF" style={styles.arrow} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  profileCard: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  profileEmail: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  editButton: {
    padding: 8,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 8,
    marginLeft: 4,
  },
  settingsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  settingsIcon: {
    width: 24,
  },
  settingsLabel: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
    marginLeft: 12,
  },
  settingsValue: {
    fontSize: 16,
    color: '#6B7280',
  },
  arrow: {
    marginLeft: 8,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    margin: 16,
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    color: '#EF4444',
    fontWeight: '600',
  },
});
