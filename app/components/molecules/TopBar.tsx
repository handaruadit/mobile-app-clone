import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'nativewind';
import React from 'react';
import { View } from 'react-native';

import { mainColor } from '@/lib/styles/Main.styles';

import Typography from '@/components/atoms/Typography';

interface ITopBar {
  showAddPlant?: boolean;
  showThemeSettings?: boolean;
}

export default function TopBar({ showAddPlant = true, showThemeSettings = true }: ITopBar) {
  const { colorScheme, toggleColorScheme } = useColorScheme();

  return (
    <View className="flex flex-row items-center justify-between w-full">
      <View>
        <Typography className="text-lg font-bold text-blue-700">Welcome, Batari</Typography>
      </View>
      <View className="flex flex-row gap-2">
        {showAddPlant && <Ionicons name="add-circle" size={28} color={mainColor.blue} />}
        {showThemeSettings && (
          <Ionicons name="ios-moon" size={28} color={colorScheme === 'dark' ? mainColor.white : mainColor.blue} onPress={toggleColorScheme} />
        )}
      </View>
    </View>
  );
}
