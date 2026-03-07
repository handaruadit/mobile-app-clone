import { Ionicons, FontAwesome5, AntDesign } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useContext } from 'react';
import React, { useState } from 'react';

import { ROUTES } from '@/lib/constants/routes';
import { mainColor } from '@/lib/styles/Main.styles';

import DashboardNavigator from '@/components/core/DashboardNavigator';
import ProfileNavigator from '@/components/core/ProfileNavigator';
import LoginScreen from '@/screens/LoginScreen';
import PlantScreen from '@/screens/PlantScreen';
import SignupScreen from '@/screens/SignupScreen';

import { SettingsContext } from '@/stores/context/SettingsContext';
import ServiceScreen from '@/screens/ServiceScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  const { showBottomBar } = useContext(SettingsContext);
  const [isAuthenticated] = useState(true); // get this from context

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName:
            | 'dashboard'
            | 'home'
            | 'home-outline'
            | 'bar-graph'
            | 'people-circle'
            | 'people-circle-outline'
            | 'solar-panel'
            | 'solar-panel-large'
            | 'heart'
            | 'heart-outline';
          size = 24;
          if (route.name === ROUTES.DashboardNavigator) {
            iconName = focused ? 'dashboard' : 'dashboard';
            return <AntDesign name={iconName} size={size} color={color} />;
          } else if (route.name === ROUTES.Plant) {
            iconName = focused ? 'solar-panel' : 'solar-panel';
            return <FontAwesome5 name={iconName} size={size} color={color} />;
          } else if (route.name === ROUTES.ProfileNavigator) {
            iconName = focused ? 'people-circle' : 'people-circle-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          } else if (route.name === ROUTES.Service) {
            iconName = focused ? 'heart' : 'heart-outline';
            return <AntDesign name="customerservice" size={size} color={color} />;
          }
        },
        headerShown: false,
        tabBarActiveTintColor: mainColor.secondary,
        // tabBarInactiveTintColor: mainColor.grey,
        // tabBarActiveBackgroundColor: mainColor.blackSecondary,
        tabBarItemStyle: {
          // display: isAuthenticated ? '' : 'none',
          // paddingBottom: 100,
          // margin: 10,
          // height: 150,
        },
        tabBarStyle: {
          height: isAuthenticated ? 50 : 0
        }
        // tabBarItemStyle
        // tabBarBadgeStyle
        // tabBarIconStyle
      })}
    >
      {isAuthenticated ? (
        <>
          <Tab.Screen
            name={ROUTES.DashboardNavigator}
            component={DashboardNavigator}
            options={{
              title: 'Dashboard',
              tabBarStyle: !showBottomBar ? { display: 'none' } : {}
            }}
          />
          <Tab.Screen name={ROUTES.Plant} options={{ title: 'Plant', tabBarStyle: {} }} component={PlantScreen} />
          <Tab.Screen name={ROUTES.Service} options={{ title: 'Service', tabBarStyle: {} }} component={ServiceScreen} />
          <Tab.Screen name={ROUTES.ProfileNavigator} options={{ title: 'Profile', tabBarStyle: {} }} component={ProfileNavigator} />
        </>
      ) : (
        <>
          <Tab.Screen name={ROUTES.SignIn} component={LoginScreen} />
          <Tab.Screen name={ROUTES.SignUp} component={SignupScreen} />
        </>
      )}
    </Tab.Navigator>
  );
}
