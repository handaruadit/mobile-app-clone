import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ImageBackground, SafeAreaView, ScrollView, View } from 'react-native';

import Typography from '@/components/atoms/Typography';
import TopBar from '@/components/molecules/TopBar';

export default function StatisticsScreen() {
  return (
    <SafeAreaView>
      <ScrollView className="pt-4 px-2">
        <TopBar />
        <View>
          <View className="rounded-lg bg-zinc-800 p-1 my-2 mx-4">
            <Typography className="text-center">Jalan Tasik Bandung</Typography>
          </View>
          <View className="flex flex-row justify-around my-2 items-center">
            <View>
              <Typography className="text-center text-zinc-500 mb-2">PV capacity</Typography>
              <Typography className="text-center">1 kWp</Typography>
            </View>
            <View>
              <Typography className="text-center text-zinc-500 mb-2">Installation date</Typography>
              <Typography className="text-center">12-15-2023</Typography>
            </View>
          </View>
          <View className="rounded-lg my-2 mx-4 h-40">
            <ImageBackground source={require('../../assets/batari-logo.jpeg')} resizeMode="cover" imageStyle={{ height: 160, borderRadius: 8 }}>
              <View className="flex flex-col h-full justify-end py-4 bg-gray-800/60 rounded-lg">
                <View className="flex flex-row justify-around">
                  <View className="w-24 flex flex-col justify-between">
                    <Typography className="text-center mb-2 font-bold text-sm">Generation this month</Typography>
                    <Typography className="text-center text-sm">0 kWh</Typography>
                  </View>
                  <View className="w-24 flex flex-col justify-between">
                    <Typography className="text-center mb-2 font-bold text-sm">Total</Typography>
                    <Typography className="text-center text-sm">0 kWh</Typography>
                  </View>
                </View>
              </View>
            </ImageBackground>
          </View>
          <View className="w-full flex items-center mt-8">
            <Ionicons name="md-add-circle-sharp" size={52} color="rgb(29 78 216)" />
            <Typography className="text-center mb-2 font-bold text-sm text-zinc-500">Add data logger</Typography>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
