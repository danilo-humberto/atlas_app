import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CountryDetailsScreen from "../screens/CountryDetailsScreen";
import CountriesScreen from "../screens/CountriesScreen";

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: "#101B2D",
        },
        headerShadowVisible: false,
        headerTintColor: "#F5F7FB",
        headerTitleStyle: {
          fontSize: 18,
          fontWeight: "700",
        },
        contentStyle: {
          backgroundColor: "#09111F",
        },
      }}
    >
      <Stack.Screen
        name="CountriesScreen"
        component={CountriesScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CountryDetailsScreen"
        component={CountryDetailsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
