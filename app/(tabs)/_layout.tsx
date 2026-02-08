import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        // 1. Sekme çubuğu stilini tanımlayın
        tabBarStyle: { 
          backgroundColor: '#C6A36D',
          borderTopColor: 'transparent', // Üst çizgiyi kaldırmak isterseniz
          elevation: 0, // Android gölgesini kaldırmak için
      height: 60, // Gerekirse yükseklik ayarı
          
        },
        tabBarHideOnKeyboard: true, // Klavye açılınca tab bar'ı gizlemek iyi bir uygulamadır
        
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: true
       
      }}
      
      >
      <Tabs.Screen
        name="Products"
        options={{
          title: 'Products',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="NewOrder"
        options={{
          title: 'New Order',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="OrderHistory"
        options={{
          title: 'Order History',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
      
    </Tabs>
    
    
  );
}
