import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { ROUTES } from '@/lib/constants/routes';

import LoginScreen from '@/screens/LoginScreen';
import SignupScreen from '@/screens/SignupScreen';

const Tab = createNativeStackNavigator();

export default function LoginNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false
      }}
    >
      <Tab.Screen name={ROUTES.SignIn} component={LoginScreen} />
      <Tab.Screen name={ROUTES.SignUp} component={SignupScreen} />
    </Tab.Navigator>
  );
}
