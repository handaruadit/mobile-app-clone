import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import React, { useContext, useEffect } from 'react';
import { useColorScheme, Appearance } from 'react-native';

import { mainColor } from '@/lib/styles/Main.styles';

import BottomTabs from '../molecules/BottomTabs';

import LoginNavigator from './LoginNavigator';

import AuthContext from '@/stores/context/AuthContext';

const MainTheme = {
  dark: true,
  colors: {
    ...DefaultTheme.colors,

    card: mainColor.black,
    text: mainColor.grey,
    border: mainColor.black,
    notification: mainColor.black,

    background: mainColor.blackSecondary,
    primary: mainColor.black
  }
};

export default function Router({}) {
  const scheme = useColorScheme();
  const { isSuccess } = useContext(AuthContext);

  useEffect(() => {
    Appearance.setColorScheme('dark');
  }, []);

  return <NavigationContainer theme={scheme === 'dark' ? DarkTheme : MainTheme}>{!isSuccess ? <LoginNavigator /> : <BottomTabs />}</NavigationContainer>;
}
