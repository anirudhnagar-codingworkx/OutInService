import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from 'react';
import Splash from "../modules/onBoarding/screens/Splash";
import { screenNames } from "./screenNames";
// import Tutorial from "../modules/onBoarding/screens/Tutorial";
import Login from "../modules/onBoarding/view/login";
import Tutorial from "../modules/onBoarding/view/tutorial";
import singUp from "../modules/onBoarding/view/singUp";
// import Login from "../modules/onBoarding/screens/Login";

const Stack = createNativeStackNavigator();



const AppNavigation = () => {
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
        name = {screenNames.Tutorial}
        component = {Tutorial}
        options={{
            headerShown: false
        }}
        />
        <Stack.Screen
        name = {screenNames.Login}
        component = {Login}
        options={{
            headerShown: false
        }}
        />
        <Stack.Screen
        name = {screenNames.SingUp}
        component = {singUp}
        options={{
            headerShown: false
        }}
        />
        </Stack.Navigator>
    </NavigationContainer>
  )
}

export default AppNavigation