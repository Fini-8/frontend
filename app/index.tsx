import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { StatusBar } from 'react-native';
import BottomTabNavigator from './components/BottomTabNavigator';
import LoginScreen from './components/LoginScreen';
import SignUpScreen from './components/SignUpScreen';
import { ThemeProvider } from './context/ThemeContext';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  return (
    <>
      <StatusBar barStyle="light-content" />
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Main" component={BottomTabNavigator} />
      </Stack.Navigator>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppNavigator />
    </ThemeProvider>
  );
}