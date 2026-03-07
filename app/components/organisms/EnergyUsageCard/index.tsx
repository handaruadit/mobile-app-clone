import { FontAwesome5 } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { View } from 'react-native';

import Typography from '@/components/atoms/Typography';
import CardBase from '@/components/molecules/CardBase';

export default function EnergyUsageCard() {
  return (
    <CardBase title="Energy Usage Source">
      <View className="flex flex-row justify-around my-4">
        <View className="flex flex-row items-center gap-2">
          <FontAwesome5 name="solar-panel" size={24} color="rgb(96,165,250)" />
          <Typography className="text-blue-400">25%</Typography>
        </View>
        <View className="flex flex-row items-center gap-2">
          <Entypo name="battery" size={24} color="rgb(22,163,74)" />
          <Typography className="text-green-600">45%</Typography>
        </View>
        <View className="flex flex-row items-center gap-2">
          <MaterialIcons name="electrical-services" size={24} color="rgb(234,88,12)" />
          <Typography className="text-orange-600">15%</Typography>
        </View>
      </View>
      <View className="flex flex-row w-full h-1.5 bg-gray-200 rounded-full overflow-hidden dark:bg-gray-700">
        <View
          className="flex flex-col justify-center overflow-hidden bg-blue-400 text-xs text-white text-center whitespace-nowrap"
          style={{ minWidth: '25%' }}
        />
        <View className="flex flex-col justify-center overflow-hidden bg-green-600 text-xs text-white text-center whitespace-nowrap" style={{ width: '45%' }} />
        <View
          className="flex flex-col justify-center overflow-hidden bg-orange-600 text-xs text-white text-center whitespace-nowrap dark:bg-white"
          style={{ width: '30%' }}
        />
      </View>
    </CardBase>
  );
}
