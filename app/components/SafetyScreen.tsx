import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function SafetyScreen() {
  const { colors } = useTheme();
  const safetyTools = [
    {
      id: 1,
      title: 'Low-Network SOS',
      description: 'Send an SMS-based emergency alert when internet conectivity is weak or unavailable'
    },
    {
      id: 2,
      title: 'Geo-Fancing',
      description: 'Lets mark safe or risky areas and get automatic entry/exit alerts'
    },
    {
      id: 3,
      title: 'Safe Route',
      description: 'Find the safest route to your destination'
    },
    {
      id: 4,
      title: 'Trusted Contacts',
      description: 'Stores and manages the people you rely on in emergencies'
    },
    {
      id: 5,
      title: 'Auto-CheckIn',
      description: "Automatically notifies contacts if you don't check in at regular intervals"
    },
  ];

  return (
    <View style={{ backgroundColor: colors.background }} className="flex-1">
      <ScrollView className="flex-1 p-6">
        {/* Header */}
        <View className="mb-6">
          <Text style={{ color: colors.text }} className="text-3xl font-bold">Safety Tools</Text>
          <Text style={{ color: colors.textSecondary }} className="text-lg mt-2">
            Features to help you stay protected
          </Text>
        </View>

        <View style={{ backgroundColor: colors.border }} className="h-px my-4" />

        {/* Safety Tools List */}
        <View className="space-y-4">
          {safetyTools.map((tool) => (
            <SafetyToolCard key={tool.id} tool={tool} />
          ))}
        </View>

        {/* Safety Tips */}
        <TouchableOpacity
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border
          }}
          className="mt-8 p-4 rounded-2xl border"
        >
          <Text style={{ color: colors.primary }} className="text-lg font-semibold text-center">
            Safety Tips
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

type SafetyTool = {
  id: number;
  title: string;
  description: string;
};

function SafetyToolCard({ tool }: { tool: SafetyTool }) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={{
        backgroundColor: colors.surface,
        borderColor: colors.border
      }}
      className="rounded-2xl border p-4"
    >
      <Text style={{ color: colors.text }} className="text-xl font-semibold">{tool.title}</Text>
      <Text style={{ color: colors.textSecondary }} className="mt-2">{tool.description}</Text>
    </TouchableOpacity>
  );
}