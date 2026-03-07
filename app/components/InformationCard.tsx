import React from 'react';
import { View } from 'react-native';

import Typography from './atoms/Typography';

type InformationCardProps = {
  title?: string | number;
  value?: string | number;
  unit?: string;
};

export default function InformationCard({ title, value, unit }: InformationCardProps) {
  return (
    <View className="rounded-xl bg-zinc-800 p-4">
      <Typography className="text-zinc-500 mb-2">{title}</Typography>
      <View className="flex flex-row items-center gap-2">
        <Typography className="text-2xl font-semibold text-slate-50">{value}</Typography>
        <Typography className="text-sm text-zinc-400">{unit}</Typography>
      </View>
    </View>
  );
}
