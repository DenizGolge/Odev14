import React from 'react';
import { View, Text, Image } from 'react-native';

import { Ionicons, Feather } from '@expo/vector-icons';

const HomeHeader: React.FC = () => {
  return (
    <View className="flex-row items-center justify-between px-5 pt-4 pb-4 bg-gray-50">
      {/* Logo ve Uygulama Adı */}
      <View className="flex-row items-center space-x-2">
        <Feather
          name="bar-chart-2"
          size={28}
          color="#503BFF"
          style={{ transform: [{ rotate: '-90deg' }] }}
        />
        <Text className="text-2xl font-bold text-gray-900">
          Fastfin
        </Text>
      </View>

      {/* İkonlar */}
      <View className="flex-row items-center space-x-4">
        <Ionicons name="notifications-outline" size={26} color="gray" />
        <Image
          source={{ uri: 'https://i.pravatar.cc/150?u=fastfinuser' }}
          className="w-10 h-10 rounded-full"
        />
      </View>
    </View>
  );
};

export default HomeHeader;