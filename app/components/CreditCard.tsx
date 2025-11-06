import React from 'react';
import { View, Text } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

const CreditCard: React.FC = () => {
  return (

    <LinearGradient
      colors={['#6E5BFF', '#503BFF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="w-80 h-48 rounded-2xl p-6 justify-between shadow-lg"
    >
      <View className="flex-row justify-between items-center">
        <Text className="text-white text-3xl font-bold italic">
          VISA
        </Text>
      </View>

      <Text className="text-white text-2xl tracking-widest font-medium">
        **** **** **** 1234
      </Text>

      <View className="flex-row justify-between">
        <View>
          <Text className="text-gray-300 text-xs uppercase">
            Card Holder Name
          </Text>
          <Text className="text-white text-sm font-medium">
            John Green
          </Text>
        </View>
        <View>
          <Text className="text-gray-300 text-xs uppercase">
            Expiry Date
          </Text>
          <Text className="text-white text-sm font-medium">
            06/27
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
};

export default CreditCard;