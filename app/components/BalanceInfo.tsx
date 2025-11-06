// components/BalanceInfo.tsx

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const BalanceInfo: React.FC = () => {
  return (
    <View className="px-5 mt-6">
      {/* Bakiye Alanı */}
      <View className="flex-row justify-between items-center mb-4">
        <View className="flex-row items-center space-x-2">
          <Text className="text-3xl">🇺🇸</Text>
          <Text className="text-lg font-semibold">USD</Text>
          <Ionicons name="chevron-down-outline" size={16} color="gray" />
        </View>
        <Text className="text-2xl font-bold text-green-600">
          15402.01
        </Text>
      </View>

      {/* IBAN Alanı */}
      <TouchableOpacity className="flex-row justify-between items-center bg-white p-4 rounded-xl shadow-sm">
        <View>
          <Text className="text-xs text-gray-500 uppercase">
            IBAN
          </Text>
          <Text className="text-base font-medium text-gray-700">
            LT12 **** **** **** 1010
          </Text>
        </View>
        <Ionicons name="chevron-forward-outline" size={24} color="gray" />
      </TouchableOpacity>
    </View>
  );
};

export default BalanceInfo;