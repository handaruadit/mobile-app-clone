import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { decode } from 'base-64';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaView } from 'react-native';
import { RootSiblingParent } from 'react-native-root-siblings';
// import * as SplashScreen from 'expo-splash-screen';

import config from '@/config';

import Router from '@/components/core/Router';

import { SettingsProvider } from '@/stores/context/SettingsContext';
import AuthProvider from '@/stores/provider/AuthProvider';

global.atob = decode;

// const StyledText = styled(Text);

// Keep the splash screen visible while we fetch resources
// SplashScreen.preventAutoHideAsync();
const queryClient = new QueryClient({
  defaultOptions: {
    queries: config.isProd
      ? undefined
      : {
          staleTime: 60000
        }
  }
});

export default function App({}) {
  return (
    <SafeAreaView className="flex flex-1 bg-black text-gray-300">
      <StatusBar style="light" />
      <RootSiblingParent>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <SettingsProvider>
              <Router />
            </SettingsProvider>
          </AuthProvider>
        </QueryClientProvider>
      </RootSiblingParent>
    </SafeAreaView>
  );
}
