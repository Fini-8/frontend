import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function SettingsScreen() {
  const { colors } = useTheme();
  const settingsItems = [
    'Personal Information',
    'Privacy & Security',
    'Preferences',
    'Notifications',
    'Location Services',
    'Emergency Settings',
    'Support',
    'App Settings',
    'Help & Support',
    'Log Out'
  ];

  return (
    <View style={{ backgroundColor: colors.background }} className="flex-1">
      <ScrollView className="flex-1 p-6">
        <View className="space-y-2">
          {settingsItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border
              }}
              className="p-4 rounded-2xl border"
            >
              <Text style={{ color: colors.text }} className="font-medium">{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* App Version */}
        <View className="items-center mt-8">
          <Text style={{ color: colors.textSecondary }}>SafeGuard v2.4.1</Text>
        </View>
      </ScrollView>
    </View>
  );
}