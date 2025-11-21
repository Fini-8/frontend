import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

type RootStackParamList = {
  Settings: undefined;
  // Add other screens here if needed
};

export default function ProfileScreen() {
  const { colors, isDarkMode, toggleDarkMode } = useTheme();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  type MenuItem = {
    id: number;
    title: string;
    screen: "Settings";
  };

  const menuItems: MenuItem[] = [
    { id: 1, title: 'Personal Information', screen: 'Settings' },
    { id: 2, title: 'Privacy & Security', screen: 'Settings' },
    { id: 3, title: 'Preferences', screen: 'Settings' },
    { id: 4, title: 'Notifications', screen: 'Settings' },
    { id: 5, title: 'Location Services', screen: 'Settings' },
    { id: 6, title: 'Emergency Settings', screen: 'Settings' },
  ];

  return (
    <View style={{ backgroundColor: colors.background }} className="flex-1">
      <ScrollView className="flex-1 p-6">
        {/* Profile Header */}
        <View className="items-center mb-8">
          <View className="w-20 h-20 bg-blue-500 rounded-full items-center justify-center mb-4">
            <Text className="text-white text-2xl font-bold">SJ</Text>
          </View>
          <Text style={{ color: colors.text }} className="text-2xl font-bold">Sarah Johnson</Text>
          <Text style={{ color: colors.textSecondary }} className="mt-1">sarah.johnson@email.com</Text>
          <View style={{ backgroundColor: isDarkMode ? colors.primaryLight : colors.primaryLight }}>
            <Text style={{ color: colors.primary }} className="font-semibold px-3 py-1 rounded-full">Premium Member</Text>
          </View>
        </View>

        {/* Theme Toggle */}
        <TouchableOpacity
          onPress={toggleDarkMode}
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border
          }}
          className="flex-row justify-between items-center p-4 rounded-2xl border mb-6"
        >
          <Text style={{ color: colors.text }} className="text-lg font-semibold">{isDarkMode ? 'Dark Mode' : 'Light Mode'}</Text>
          <View
            style={{
              backgroundColor: isDarkMode ? colors.primary : '#3b82f6',
              width: 48,
              height: 24,
              borderRadius: 12
            }}
          >
            {/* Toggle indicator */}
            <View
              style={{
                width: 20,
                height: 20,
                borderRadius: 10,
                backgroundColor: 'white',
                marginTop: 2,
                marginLeft: isDarkMode ? 22 : 2,
              }}
            />
          </View>
        </TouchableOpacity>

        {/* Account Section */}
        <View className="mb-6">
          <Text style={{ color: colors.text }} className="text-lg font-semibold mb-4">Account</Text>
          <View className="space-y-2">
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={{
                  backgroundColor: colors.surface,
                  borderColor: colors.border
                }}
                className="p-4 rounded-2xl border"
                onPress={() => navigation.navigate(item.screen)}
              >
                <Text style={{ color: colors.text }} className="font-medium">{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* App Version */}
        <View className="items-center mt-8">
          <Text style={{ color: colors.textSecondary }}>SafeGuard v2.4.1</Text>
        </View>
      </ScrollView>
    </View>
  );
}