import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Text, View } from 'react-native';
import ContactsScreen from './ContactsScreen';
import HomeScreen from './HomeScreen';
import ProfileScreen from './ProfileScreen';
import SafetyScreen from './SafetyScreen';
import SettingsScreen from './SettingsScreen';
import { useTheme } from '../context/ThemeContext'; // Adjust the path based on your project structure

const Tab = createBottomTabNavigator();
const { width } = Dimensions.get('window');

export default function BottomTabNavigator() {
  const { colors, isDarkMode } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string = '';
          let label: string = '';

          if (route.name === 'Home') {
            iconName = '🏠';
            label = 'Home';
          } else if (route.name === 'Contacts') {
            iconName = '👥';
            label = 'Contacts';
          } else if (route.name === 'Safety') {
            iconName = '🛡️';
            label = 'Safety';
          } else if (route.name === 'Profile') {
            iconName = '👤';
            label = 'Profile';
          } else if (route.name === 'Settings') {
            iconName = '⚙️';
            label = 'Settings';
          }

          return (
            <TabBarIcon
              focused={focused}
              iconName={iconName}
              label={label}
            />
          );
        },
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          height: 80,
          paddingBottom: 20,
          paddingTop: 10,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          elevation: 0,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        tabBarShowLabel: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Contacts" component={ContactsScreen} />
      <Tab.Screen name="Safety" component={SafetyScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

type TabBarIconProps = {
  focused: boolean;
  iconName: string;
  label: string;
};

const TabBarIcon = ({ focused, iconName, label }: TabBarIconProps) => {
  const { colors, isDarkMode } = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (focused) {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1.2,
          friction: 3,
          tension: 40,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        })
      ]).start();
    } else {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 3,
          tension: 40,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        })
      ]).start();
    }
  }, [focused]);

  return (
    <View className="flex-1 items-center justify-center">
      <Animated.View
        style={{
          transform: [{ scale: scaleAnim }],
          backgroundColor: focused ? (isDarkMode ? colors.primaryLight : colors.primaryLight) : 'transparent',
          borderRadius: 12,
          padding: 12,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            color: colors.primary,
            textShadowColor: focused ? 'rgba(236, 72, 153, 0.3)' : 'transparent',
            textShadowOffset: { width: 0, height: 0 },
            textShadowRadius: focused ? 10 : 0,
          }}
        >
          {iconName}
        </Text>
      </Animated.View>

      {/* Animated Label */}
      <Animated.Text
        style={{
          opacity: fadeAnim,
          transform: [{
            translateY: fadeAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [5, 0]
            })
          }],
          color: focused ? colors.primary : colors.textSecondary,
          fontSize: 12,
          fontWeight: '600',
          marginTop: 4,
        }}
      >
        {label}
      </Animated.Text>

      {/* Active Indicator */}
      {focused && (
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ scale: fadeAnim }],
            width: 6,
            height: 6,
            backgroundColor: colors.primary,
            borderRadius: 3,
            position: 'absolute',
            top: -4,
          }}
        />
      )}
    </View>
  );
};