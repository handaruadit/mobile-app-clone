import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { ROUTES } from '@/lib/constants/routes';

import Donate from '@/screens/Donate';
import Profile from '@/screens/Profile';

const Stack = createNativeStackNavigator();

export default function ProfileNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name={ROUTES.Profile} component={Profile} />
      <Stack.Screen
        name={ROUTES.ProfileDetail}
        options={{
          title: '',
          headerBackTitleVisible: false
        }}
        component={Donate}
      />
    </Stack.Navigator>
  );
}
