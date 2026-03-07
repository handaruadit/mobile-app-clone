import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { useColorScheme } from 'react-native';

import { ROUTES } from '@/lib/constants/routes';

import Dashboard from '@/screens/Dashboard';
import QuizSummaryScreen from '@/screens/QuizSummaryScreen';

const Stack = createNativeStackNavigator();

export default function DashboardNavigator() {
  const isDarkMode = useColorScheme() === 'dark';

  // navigation.addListener('state', (e: any) => {
  //   // console.log("CEK STATE", e.data?.state.history[e.data?.state.history.length-1])
  // });

  return (
    <Stack.Navigator screenOptions={{ navigationBarColor: isDarkMode ? 'black' : 'white' }}>
      <Stack.Screen
        name={ROUTES.Dashboard}
        component={Dashboard}
        options={{
          headerShown: false,
          headerBackTitleVisible: false
        }}
      />
      <Stack.Screen
        name={ROUTES.DashboardDetail}
        component={QuizSummaryScreen}
        options={{
          headerBackVisible: false,
          headerBackTitleVisible: false
        }}
      />
    </Stack.Navigator>
  );
}
