import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import { Ionicons } from '@expo/vector-icons';


interface ActionButtonProps {
  icon: React.ReactNode;
  label: string;
  bgColor: string;
}


const ActionButton: React.FC<ActionButtonProps> = ({
  icon,
  label,
  bgColor,
}) => (
  <TouchableOpacity className="items-center">

    <View
      className={`w-16 h-16 rounded-full justify-center items-center mb-2 ${bgColor}`}
    >
      {icon}
    </View>
    <Text className="text-sm font-medium text-gray-700">
      {label}
    </Text>
  </TouchableOpacity>
);

const QuickActions: React.FC = () => {
  return (
    <View className="px-5 mt-8">
      <Text className="text-lg font-semibold text-gray-900 mb-4">
        Quick Actions
      </Text>
      <View className="flex-row justify-around">
        <ActionButton
          label="Send Funds"
          bgColor="bg-blue-100"
          icon={<Ionicons name="arrow-up-outline" size={28} color="#3B82F6" />}
        />
        <ActionButton
          label="Browse People"
          bgColor="bg-orange-100"
          icon={<Ionicons name="people-outline" size={28} color="#F97316" />}
        />
        <ActionButton
          label="Get Reports"
          bgColor="bg-yellow-100"
          icon={
            <Ionicons name="document-text-outline" size={28} color="#EAB308" />
          }
        />
      </View>
    </View>
  );
};

export default QuickActions;