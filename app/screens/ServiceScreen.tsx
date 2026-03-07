import React from 'react';
import { Linking, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Typography from '@/components/atoms/Typography';
import { COLORS } from '@/styles/theme';
import TopBar from '@/components/molecules/TopBar';
import MainTemplate from '@/components/templates/MainTemplate';

export default function ServiceScreen() {
  return (
    <MainTemplate>
      <View className="flex-1 pt-10 pb-4">
        <TopBar showAddPlant={false} />
        <View className="mt-4">
          <View className="items-center justify-center w-full h-48 rounded-xl bg-background-muted dark:bg-background-dark-muted">
            <Typography className="text-3xl font-bold">Service</Typography>
          </View>
          <View className="flex-row flex-1 gap-4 px-4 py-4">
            <View className="items-center justify-center p-2 bg-orange-500 rounded-full">
              <Ionicons name="help-circle" color={'white'} size={32} />
            </View>
            <View className="flex-col">
              <Typography className="text-lg font-semibold text-foreground dark:text-foreground-dark">My Consultation</Typography>
              <Typography className="text-foreground dark:text-foreground-dark">Latest Query</Typography>
            </View>
          </View>
          <View className="items-center justify-center py-2 rounded-xl bg-background-primary dark:bg-background-dark-primary">
            <Typography className="text-lg font-medium text-foreground dark:text-foreground-dark">Information Center</Typography>
            <View className="flex-row items-center justify-around w-full py-2 mt-4">
              <TouchableOpacity className="flex-1">
                <View className="items-center">
                  <Ionicons name="book" size={28} color={COLORS.green500} />
                  <Typography className="text-foreground dark:text-foreground-dark">Manual</Typography>
                </View>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1">
                <View className="items-center">
                  <Ionicons name="settings" size={28} color={COLORS.green500} />
                  <Typography className="text-foreground dark:text-foreground-dark">Video</Typography>
                </View>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1" onPress={() => Linking.openURL('https://www.batarienergy.com/product')}>
                <View className="items-center">
                  <Ionicons name="server" size={28} color={COLORS.green500} />
                  <Typography className="text-foreground dark:text-foreground-dark">More Products</Typography>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </MainTemplate>
  );
}
