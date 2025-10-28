import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import CustomTabBar from '../components/CustomTabBar';
import tabs from '../data/tabs.json';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import FeedsScreen from '../screens/FeedScreen';
import FeedScreen from '../screens/FeedScreen';

const Tab = createBottomTabNavigator();

const COMPONENTS: any = {
  HomeScreen,
  ProfileScreen,
  SettingsScreen,
  FeedScreen
};

const TabNavigator = () => {
  return (
    <Tab.Navigator tabBar={(props) => <CustomTabBar {...props} />}>
      {tabs.map((tab, index) => {
        const ScreenComponent = COMPONENTS[tab.component];
        return (
          <Tab.Screen
            key={index}
            name={tab.name}
            component={ScreenComponent}
            options={{ title: tab.label }}
          />
        );
      })}
    </Tab.Navigator>
  );
};

export default TabNavigator;
