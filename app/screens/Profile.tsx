import { MaterialCommunityIcons } from '@expo/vector-icons';
import { MaterialIcons } from '@expo/vector-icons';
import { FontAwesome } from '@expo/vector-icons';
import React, { useContext } from 'react';
import { Image, Pressable, SafeAreaView, ScrollView, View } from 'react-native';

import { mainColor } from '@/lib/styles/Main.styles';

import Typography from '@/components/atoms/Typography';
import SettingItem from '@/components/molecules/SettingItem';

import AuthContext from '@/stores/context/AuthContext';

export default function ProfileScreen() {
  const { logout } = useContext(AuthContext);

  const onLogout = () => {
    logout();
  };

  return (
    <SafeAreaView>
      <ScrollView className="px-2 dark:bg-slate-200">
        <View className="h-28 bg-zinc-800 flex flex-row items-center pl-6 my-4">
          <Image alt="profile" source={require('../../assets/favicon.png')} className="h-16 w-16 rounded-full mr-4" />
          <Typography className="text-xl font-bold">Abdul</Typography>
        </View>
        <View className="bg-zinc-800 mb-4">
          <SettingItem title="Configure WiFi datalogger" icon={<MaterialCommunityIcons name="wifi-settings" size={24} color={mainColor.blue} />} />
          <SettingItem title="Local debugging" icon={<FontAwesome name="sliders" size={24} color={mainColor.orange} />} />
        </View>
        <View className="bg-zinc-800 mb-4">
          <SettingItem title="Message Center" icon={<MaterialCommunityIcons name="android-messages" size={24} color={mainColor.grey} />} />
        </View>
        <Typography className="ml-6 font-bold">Settings</Typography>
        <View className="bg-zinc-800 my-4">
          <SettingItem title="Clear" icon={<MaterialIcons name="clear" size={24} color={mainColor.blueGray} />} />
          <SettingItem title="Check for udpate" icon={<MaterialIcons name="update" size={24} color={mainColor.blueGray} />} />
          <SettingItem title="Security center" icon={<MaterialCommunityIcons name="security" size={24} color={mainColor.blueGray} />} />
          <SettingItem title="Language" icon={<FontAwesome name="language" size={24} color={mainColor.blueGray} />} />
        </View>
        <View className="bg-zinc-800 mb-4">
          <SettingItem title="About" icon={<FontAwesome name="exclamation-circle" size={24} color={mainColor.blueGray} />} />

          <Pressable android_ripple={{ color: '#ccc' }} onPress={onLogout}>
            <SettingItem title="Logout" icon={<MaterialCommunityIcons name="logout" size={24} color={mainColor.red} />} textColor="text-rose-500" />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
