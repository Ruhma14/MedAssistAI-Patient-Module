import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/home/HomeScreen';
import AIChatScreen from '../screens/ai/AIChatScreen';
import AIResultScreen from '../screens/ai/AIResultScreen';
import DoctorSearchScreen from '../screens/doctors/DoctorSearchScreen';
import DoctorProfileScreen from '../screens/doctors/DoctorProfileScreen';
import BookAppointmentScreen from '../screens/appointments/BookAppointmentScreen';
import AppointmentsScreen from '../screens/appointments/AppointmentsScreen';
import RecordsScreen from '../screens/records/RecordsScreen';
import AIHistoryScreen from '../screens/records/AIHistoryScreen';
import MedicalHistoryScreen from '../screens/records/MedicalHistoryScreen';
import DiagnosesScreen from '../screens/records/DiagnosesScreen';
import PrescriptionsScreen from '../screens/records/PrescriptionsScreen';
import HealthMonitoringScreen from '../screens/health/HealthMonitoringScreen';
import ConnectDeviceScreen from '../screens/health/ConnectDeviceScreen';
import EmergencyScreen from '../screens/emergency/EmergencyScreen';
import EmergencyAlertScreen from '../screens/emergency/EmergencyAlertScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import EditProfileScreen from '../screens/profile/EditProfileScreen';
import SettingsScreen from '../screens/profile/SettingsScreen';
import { COLORS } from '../theme';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

function TabIcon({ name, color, size }) {
  return <Ionicons name={name} color={color} size={size} />;
}

function MainTabs() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarStyle: { height: 64, paddingBottom: 7, paddingTop: 6 },
        tabBarLabelStyle: { fontSize: 10, fontWeight: '700' },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Home: 'home-outline',
            AI: 'sparkles-outline',
            Appointments: 'calendar-outline',
            Health: 'heart-outline',
            Profile: 'person-outline'
          };
          return <TabIcon name={icons[route.name]} color={color} size={size} />;
        }
      })}
    >
      <Tabs.Screen name="Home" component={HomeScreen} />
      <Tabs.Screen name="AI" component={AIChatScreen} />
      <Tabs.Screen name="Appointments" component={AppointmentsScreen} />
      <Tabs.Screen name="Health" component={HealthMonitoringScreen} />
      <Tabs.Screen name="Profile" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}

export default function MainNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="AIChat" component={AIChatScreen} />
      <Stack.Screen name="AIResult" component={AIResultScreen} />
      <Stack.Screen name="Doctors" component={DoctorSearchScreen} />
      <Stack.Screen name="DoctorProfile" component={DoctorProfileScreen} />
      <Stack.Screen name="BookAppointment" component={BookAppointmentScreen} />
      <Stack.Screen name="Records" component={RecordsScreen} />
      <Stack.Screen name="MedicalHistory" component={MedicalHistoryScreen} />
      <Stack.Screen name="AIHistory" component={AIHistoryScreen} />
      <Stack.Screen name="Diagnoses" component={DiagnosesScreen} />
      <Stack.Screen name="Prescriptions" component={PrescriptionsScreen} />
      <Stack.Screen name="ConnectDevice" component={ConnectDeviceScreen} />
      <Stack.Screen name="Emergency" component={EmergencyScreen} />
      <Stack.Screen name="EmergencyAlert" component={EmergencyAlertScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}
