import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function HomeScreen() {
  const { colors } = useTheme();

  return (
    <View style={{ backgroundColor: colors.background }} className="flex-1">
      <ScrollView className="flex-1 p-6">

        {/* Header */}
        <View className="items-center mb-8">
          <Text style={{ color: colors.primary }} className="text-3xl font-bold">Emergency SOS</Text>
          <Text style={{ color: colors.primary }} className="text-lg mt-2">Press & Hold</Text>
        </View>

        {/* SOS Button */}
        <TouchableOpacity className="items-center mb-8">
          <View className="w-32 h-32 bg-pink-500 rounded-full items-center justify-center shadow-lg">
            <Text className="text-white text-xl font-bold">SOS</Text>
          </View>
        </TouchableOpacity>

        {/* Quick Actions */}
        <View className="mb-8">
          <Text style={{ color: colors.primary }} className="text-xl font-semibold mb-4">Quick Actions</Text>

          <View className="space-y-4">
            <QuickActionItem
              title="Share Location"
              subtitle="Send your live location"
            />
            <QuickActionItem
              title="Fake Call"
              subtitle="Simulate an incoming call"
            />
            <QuickActionItem
              title="Loud Alarm"
              subtitle="Activate emergency siren"
            />
            <QuickActionItem
              title="Safety Status"
            />
          </View>
        </View>

        {/* Status Card */}
        <StatusCard />

      </ScrollView>
    </View>
  );
}

function QuickActionItem({ title, subtitle }: { title: string; subtitle?: string }) {
  const { colors, isDarkMode } = useTheme();

  return (
    <TouchableOpacity
      style={{
        backgroundColor: isDarkMode ? colors.surface : colors.primaryLight,
        borderColor: colors.primary
      }}
      className="p-4 rounded-2xl border"
    >
      <Text style={{ color: colors.primary }} className="text-lg font-semibold">{title}</Text>
      {subtitle && <Text style={{ color: colors.primary }} className="mt-1 opacity-75">{subtitle}</Text>}
    </TouchableOpacity>
  );
}

function StatusCard() {
  const { colors, isDarkMode } = useTheme();

  return (
    <View
      style={{
        backgroundColor: isDarkMode ? colors.surface : colors.successLight,
        borderColor: colors.success
      }}
      className="p-4 rounded-2xl border"
    >
      <Text style={{ color: colors.success }} className="text-lg font-semibold">All systems active</Text>
      <Text style={{ color: colors.success }} className="mt-1 opacity-75">Protected</Text>
    </View>
  );
}