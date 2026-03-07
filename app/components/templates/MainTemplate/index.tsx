import React from 'react';
import { SafeAreaView, ScrollView } from 'react-native';

export default function MainTemplate({ children }: { children: React.ReactNode }) {
  return (
    <SafeAreaView className="flex-1">
      <ScrollView className="flex-1 px-2 dark:bg-slate-200">{children}</ScrollView>
    </SafeAreaView>
  );
}
