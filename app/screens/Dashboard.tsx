import React from 'react';
import { View } from 'react-native';

import InformationCard from '@/components/InformationCard';
import PowerGeneratedLineChart from '@/components/PowerGeneratedLineChart';
import Typography from '@/components/atoms/Typography';
import TopBar from '@/components/molecules/TopBar';
import EnergyUsageCard from '@/components/organisms/EnergyUsageCard';
import MonthlyGeneration from '@/components/organisms/MonthlyGeneration';
import MainTemplate from '@/components/templates/MainTemplate';

export default function Dashboard() {
  return (
    <MainTemplate>
      <View className="pt-8 pb-4">
        <TopBar />
      </View>
      <View className="flex flex-row gap-2 justify-start">
        <View className="flex flex-col w-32 justify-between">
          <InformationCard title="Capacity" value="320" unit="kWh" />
          <InformationCard title="Consumption" value="120" unit="kWh" />
          <InformationCard title="Total Charging" value="100.9" unit="kWh" />
        </View>
        <View className="flex-1 rounded-xl bg-zinc-800 p-4">
          <Typography className="text-zinc-500">Power Generated Today</Typography>
          <PowerGeneratedLineChart />
        </View>
      </View>
      <View className="mt-2">
        <EnergyUsageCard />
      </View>
      <View className="my-6">
        <MonthlyGeneration />
      </View>
    </MainTemplate>
  );
}
