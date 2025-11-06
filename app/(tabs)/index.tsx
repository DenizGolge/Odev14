

import React from 'react';
import { View, ScrollView, FlatList, ListRenderItem } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


import HomeHeader from 'app/components/HomeHeader';
import CreditCard from 'app/components/CreditCard';
import BalanceInfo from 'app/components/BalanceInfo';
import QuickActions from 'app/components/QuickActions';

// Veri tipi
interface CardData {
  id: string;
  type: string;
}

// statik data
const cardData: CardData[] = [{ id: '1', type: 'visa' }];

export default function HomeScreen() {
  const renderCard: ListRenderItem<CardData> = ({ item }) => <CreditCard />;

  return (
    <SafeAreaView className="flex-1 bg-gray-50"> 
      {/* 1. Header Bileşeni */}
      <HomeHeader />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName="pb-[100px]" 
      >
        {/* 2. Kredi Kartı Alanı */}
        <View className="mt-4"> 
          <FlatList
            data={cardData}
            renderItem={renderCard}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerClassName="pl-5"
          />
        </View>

        {/* 3. Bakiye/IBAN Bilgisi */}
        <BalanceInfo />

        {/* 4. Hızlı Eylemler (Quick Actions) */}
        <QuickActions />
      </ScrollView>
    </SafeAreaView>
  );
}