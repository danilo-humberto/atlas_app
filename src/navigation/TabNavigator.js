import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import FavoritesScreen from '../screens/FavoritesScreen';
import StackNavigator from './StackNavigator';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#4FD1B5',
        tabBarInactiveTintColor: '#70839F',
        tabBarStyle: {
          height: 72,
          paddingTop: 8,
          paddingBottom: 10,
          backgroundColor: '#101B2D',
          borderTopColor: '#233754',
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '700',
        },
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons
            name={
              route.name === 'CountriesTab'
                ? focused
                  ? 'earth'
                  : 'earth-outline'
                : focused
                  ? 'heart'
                  : 'heart-outline'
            }
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen
        name="CountriesTab"
        component={StackNavigator}
        options={{ title: 'Países' }}
      />
      <Tab.Screen
        name="FavoritesTab"
        component={FavoritesScreen}
        options={{ title: 'Favoritos' }}
      />
    </Tab.Navigator>
  );
}
