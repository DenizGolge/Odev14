// app/(tabs)/_layout.tsx

import React from 'react';
import { View, Platform, TouchableOpacity, Alert } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
// NativeWind import'u YOK

// Tiplendirme
interface CustomTabBarButtonProps {
  children: React.ReactNode;
  onPress: () => void;
}

// Özel orta buton (Pixel-perfect ölçülerle)
const CustomTabBarButton: React.FC<CustomTabBarButtonProps> = ({
  children,
  onPress,
}) => (
  <TouchableOpacity
    style={{
      top: -20, 
      justifyContent: 'center',
      alignItems: 'center',
    }}
    onPress={onPress}
  >
    
    <View className="w-[56px] h-[56px] rounded-full bg-[#6E5BFF] shadow-lg shadow-purple-400">
      {children}
    </View>
  </TouchableOpacity>
);

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: '#6E5BFF',
        tabBarInactiveTintColor: '#9A9A9A',
        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          elevation: 0,
          borderTopWidth: 1,
          borderTopColor: '#E0E0E0',
          height: 84, 
          paddingBottom: 34,
          backgroundColor: '#FFFFFF',
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
          marginTop: 4, 
        },
        tabBarIconStyle: {
          marginTop: 4, 
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Wallet',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'wallet' : 'wallet-outline'}
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          title: 'Analytics',
          tabBarIcon: ({ color, focused }) => (
            <MaterialIcons
              name="bar-chart"
              size={28}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="(action)" 
        options={{
          title: '',
          tabBarIcon: () => (
            <Ionicons name="swap-horizontal" size={32} color="#FFFFFF" />
          ),
          tabBarButton: (props) => (
            <CustomTabBarButton
              {...props}
              onPress={() => Alert.alert('Action!', 'Orta butona tıklandı.')}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="investing"
        options={{
          title: 'Investing',
          tabBarIcon: ({ color, focused }) => (
            <Feather name="trending-up" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: 'More',
          tabBarIcon: ({ color, focused }) => (
            <Feather name="grid" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}