import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

const { width, height } = Dimensions.get('window');

export default function ContactsScreen() {
  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: 'Mom',
      relationship: 'Mother',
      phone: '+1 234-567-8901',
      emergency: true,
      avatar: '👩'
    },
    {
      id: 2,
      name: 'Best Friend Emma',
      relationship: 'Friend',
      phone: '+1 234-567-8902',
      emergency: true,
      avatar: '👭'
    },
    {
      id: 3,
      name: 'Sister Lisa',
      relationship: 'Sister',
      phone: '+1 234-567-8903',
      emergency: false,
      avatar: '👧'
    },
    {
      id: 4,
      name: 'Dad',
      relationship: 'Father',
      phone: '+1 234-567-8904',
      emergency: true,
      avatar: '👨'
    }
  ]);

  const { colors, isDarkMode } = useTheme();

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideUpAnim, {
        toValue: 0,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      })
    ]).start();
  }, []);

  const emergencyContacts = contacts.filter(contact => contact.emergency);
  const otherContacts = contacts.filter(contact => !contact.emergency);

  return (
    <View className="flex-1" style={{ backgroundColor: colors.background }}>
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header */}
        <Animated.View
          className="px-6 pt-16 pb-4"
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideUpAnim }]
          }}
        >
          <View className="flex-row justify-between items-center mb-2">
            <View className="flex-1">
              <Text className="text-3xl font-bold" style={{ color: colors.text }}>Emergency Contacts</Text>
              <Text style={{ color: colors.textSecondary }} className="mt-1">
                {emergencyContacts.length} primary contact{emergencyContacts.length !== 1 ? 's' : ''}
              </Text>
            </View>
            <TouchableOpacity className="w-12 h-12 rounded-2xl items-center justify-center shadow-lg" style={{ backgroundColor: colors.primary }}>
              <Text style={{ color: '#fff' }} className="text-xl font-bold">+</Text>
            </TouchableOpacity>
          </View>
          <Text style={{ color: colors.textSecondary }} className="text-sm mt-2">
            These contacts will be notified immediately during emergencies
          </Text>
        </Animated.View>

        {/* Emergency Contacts Section */}
        <Animated.View
          className="mt-6"
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideUpAnim }]
          }}
        >
          <View className="px-6 mb-4">
            <Text className="text-lg font-semibold" style={{ color: colors.text }}>Emergency Contacts</Text>
            <Text style={{ color: colors.textSecondary }} className="text-sm">Primary emergency responders</Text>
          </View>

          <View className="px-6">
            {emergencyContacts.map((contact, index) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                delay={index * 100}
                isEmergency={true}
              />
            ))}
          </View>
        </Animated.View>

        {/* Other Contacts Section */}
        {otherContacts.length > 0 && (
          <Animated.View
            className="mt-8"
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideUpAnim }]
            }}
          >
            <View className="px-6 mb-4">
              <Text className="text-lg font-semibold" style={{ color: colors.text }}>Other Contacts</Text>
              <Text style={{ color: colors.textSecondary }} className="text-sm">Additional trusted contacts</Text>
            </View>

            <View className="px-6">
              {otherContacts.map((contact, index) => (
                <ContactCard
                  key={contact.id}
                  contact={contact}
                  delay={index * 100 + 300}
                  isEmergency={false}
                />
              ))}
            </View>
          </Animated.View>
        )}

        {/* Quick Actions */}
        <Animated.View
          className="mt-8 px-6"
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideUpAnim }]
          }}
        >
          <Text className="text-lg font-semibold mb-4" style={{ color: colors.text }}>Quick Actions</Text>
          <View className="flex-row space-x-4">
            <QuickActionButton
              icon="📞"
              title="Call All"
              subtitle="Call emergency contacts"
              color="#EC4899"
              delay={0}
            />
            <QuickActionButton
              icon="📢"
              title="Alert All"
              subtitle="Send emergency alert"
              color="#EF4444"
              delay={100}
            />
          </View>
        </Animated.View>

        {/* Stats Card */}
        <Animated.View
          className="mt-8 mx-6"
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideUpAnim }]
          }}
        >
          <LinearGradient
            colors={['#EC4899', '#F472B6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="rounded-3xl p-6 shadow-lg"
          >
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-white text-lg font-semibold">Safety Network</Text>
                <Text className="text-pink-100 text-sm mt-1">
                  {contacts.length} trusted contact{contacts.length !== 1 ? 's' : ''}
                </Text>
              </View>
              <View className="bg-white/20 rounded-full w-12 h-12 items-center justify-center">
                <Text className="text-white text-lg">🛡️</Text>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>
      </ScrollView>

      {/* Floating Action Button */}
      <Animated.View
        className="absolute bottom-6 right-6"
        style={{
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }]
        }}
      >
        <TouchableOpacity style={{ width: 64, height: 64, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary }}>
          <Text style={{ color: '#fff', fontSize: 20, fontWeight: '700' }}>+</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

function ContactCard({ contact, delay, isEmergency }: any) {
  const { colors, isDarkMode } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 500,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        })
      ]).start();
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.98,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handleCall = () => {
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 0.95,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      })
    ]).start();
    // Handle call logic
  };

  const handleMessage = () => {
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 0.95,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      })
    ]).start();
    // Handle message logic
  };

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [
          { translateY: slideAnim },
          { scale: scaleAnim }
        ]
      }}
      className="mb-4"
    >
      <View style={{ backgroundColor: colors.surface, borderLeftColor: isEmergency ? colors.primary : colors.border, borderLeftWidth: 4, borderRadius: 16, padding: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
            <View style={{ width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12, backgroundColor: isEmergency ? colors.primaryLight : colors.surface }}>
              <Text style={{ fontSize: 18 }}>{contact.avatar}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text, marginRight: 8 }}>
                  {contact.name}
                </Text>
                {isEmergency && (
                  <View style={{ backgroundColor: colors.primary, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 }}>
                    <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>EMERGENCY</Text>
                  </View>
                )}
              </View>
              <Text style={{ color: colors.textSecondary, fontSize: 14 }}>{contact.relationship}</Text>
            </View>
          </View>
        </View>

        <Text style={{ color: colors.text, fontWeight: '600', fontSize: 16, marginBottom: 16 }}>
          {contact.phone}
        </Text>

        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity
            style={{ flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: isEmergency ? colors.primary : colors.surface, marginRight: 12 }}
            onPress={handleCall}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            activeOpacity={0.8}
          >
            <Text style={{ fontWeight: '700', color: isEmergency ? '#fff' : colors.text }}>
              Call
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: isEmergency ? colors.primaryLight : colors.surface }}
            onPress={handleMessage}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            activeOpacity={0.8}
          >
            <Text style={{ fontWeight: '700', color: isEmergency ? '#fff' : colors.text }}>
              Message
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
}

function QuickActionButton({ icon, title, subtitle, color, delay }: any) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const { colors } = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 4,
          tension: 40,
          useNativeDriver: true,
        })
      ]).start();
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ scale: scaleAnim }]
      }}
      className="flex-1"
    >
      <TouchableOpacity
        style={{ backgroundColor: colors.surface, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: colors.border }}
        activeOpacity={0.8}
      >
        <View style={{ width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 12, backgroundColor: color + '20' }}>
          <Text style={{ fontSize: 20 }}>{icon}</Text>
        </View>
        <Text style={{ fontWeight: '700', color: colors.text, fontSize: 16 }}>{title}</Text>
        <Text style={{ color: colors.textSecondary, fontSize: 12, marginTop: 6 }}>{subtitle}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}