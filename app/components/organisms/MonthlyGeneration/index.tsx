import { Feather } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { View } from 'react-native';

import Typography from '@/components/atoms/Typography';

export default function MonthlyGeneration() {
  return (
    <View>
      <Typography className="text-xl font-semibold">Monthly Generation</Typography>
      <Typography className="text-xs text-zinc-500 mb-4">Updated 10 minutes ago</Typography>
      <View className="flex flex-row ml-2 justify-around gap-4">
        <View className="bg-zinc-800 py-1 px-2 rounded-lg items-center justify-between flex-1 h-36">
          <Typography className="text-zinc-500 font-semibold text-lg">Sept</Typography>
          <Ionicons name="partly-sunny-outline" size={42} color="rgb(113 113 122)" />
          <Typography className="text-md text-zinc-500">1800 kWh</Typography>
        </View>
        <View className=" bg-blue-700 py-2 px-2 rounded-lg items-center justify-between flex-1 h-36">
          <Typography className="text-zinc-200 font-semibold text-lg">Nov</Typography>
          <Feather name="sun" size={42} color="rgb(228 228 231)" />
          <Typography className="text-md text-zinc-200">2000 kWh</Typography>
        </View>
        <View className="bg-zinc-800 py-1 px-2 rounded-lg items-center justify-between flex-1 h-36">
          <Typography className="text-zinc-500 font-semibold text-lg">Dec</Typography>
          <Ionicons name="rainy" size={42} color="rgb(113 113 122)" />
          <Typography className="text-md text-zinc-500">800 kWh</Typography>
        </View>
      </View>
    </View>
  );
}
