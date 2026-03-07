import React from 'react';
import { View } from 'react-native';

import { mergeTailwindClass } from '@/lib/helper';

import Typography from '../atoms/Typography';

export default function CardBase({ children, title, className }: { children: React.ReactNode; title?: string; className?: string }) {
  return (
    <View className={mergeTailwindClass('flex flex-row', className || '')}>
      <View className="flex-1 rounded-xl bg-zinc-800 p-4">
        <Typography className="text-zinc-500 mb-2">{title}</Typography>
        {children}
      </View>
    </View>
  );
}
