import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';

function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>['name'];
  color: string;
}) {
  return <FontAwesome size={24} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#10B981',
        tabBarInactiveTintColor: Colors[colorScheme ?? 'light'].tabIconDefault,
        headerShown: useClientOnlyValue(false, true),
        tabBarStyle: {
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'ホーム',
          tabBarIcon: ({ color }) => <TabBarIcon name="home" color={color} />,
          headerTitle: 'Fyllo',
          headerTitleStyle: {
            fontWeight: 'bold',
            color: '#10B981',
          },
        }}
      />
      <Tabs.Screen
        name="meals"
        options={{
          title: '食事',
          tabBarIcon: ({ color }) => <TabBarIcon name="cutlery" color={color} />,
          headerTitle: '食事記録',
        }}
      />
      <Tabs.Screen
        name="health"
        options={{
          title: '健康',
          tabBarIcon: ({ color }) => <TabBarIcon name="heartbeat" color={color} />,
          headerTitle: '健康データ',
        }}
      />
      <Tabs.Screen
        name="supplements"
        options={{
          title: 'サプリ',
          tabBarIcon: ({ color }) => <TabBarIcon name="leaf" color={color} />,
          headerTitle: 'おすすめサプリ',
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: '設定',
          tabBarIcon: ({ color }) => <TabBarIcon name="cog" color={color} />,
          headerTitle: '設定',
        }}
      />
    </Tabs>
  );
}
