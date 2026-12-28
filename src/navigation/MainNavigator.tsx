import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from 'react';
import Splash from "../modules/ois/screens/Splash";
import { screenNames } from "./screenNames";
import Tutorial_01 from "../modules/ois/screens/Tutorial_01";

const Stack = createNativeStackNavigator();



const MainNavigator = () => {
  return (
    <NavigationContainer>
        <Stack.Navigator
        initialRouteName={screenNames.Splash}
        >
        <Stack.Screen 
        name = {screenNames.Splash}
        component = {Splash}
        options={{
            headerShown: false
        }}
        />
        <Stack.Screen
        name = {screenNames.Tutorial_01}
        component = {Tutorial_01}
        options={{
            headerShown: false
        }}
        />
        </Stack.Navigator>
    </NavigationContainer>
  )
}

export default MainNavigator