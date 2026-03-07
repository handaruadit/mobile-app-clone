import React from 'react';
import { View } from 'react-native';
import { twMerge } from 'tailwind-merge';

import Typography from '@/components/atoms/Typography';

export default function SettingItem({ icon, title, textColor }: { icon: React.ReactNode; title: string; textColor?: string }) {
  return (
    <View className="flex flex-row items-center py-3 ml-6">
      <View className="w-6">{icon}</View>
      <Typography className={twMerge('ml-4', textColor || '')}>{title}</Typography>
    </View>
  );
}
