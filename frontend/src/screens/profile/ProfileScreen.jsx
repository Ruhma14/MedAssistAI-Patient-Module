import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/common/Screen';
import FeatureCard from '../../components/cards/FeatureCard';
import SectionTitle from '../../components/common/SectionTitle';
import { useAuth } from '../../context/AuthContext';
import { COLORS, RADIUS } from '../../theme';

export default function ProfileScreen({ navigation }) {
  const { user } = useAuth();
  const initials = user?.name?.trim()?.split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase() || 'P';
  return (
    <Screen>
      <Text style={styles.pageTitle}>My profile</Text>
      <View style={styles.hero}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{initials}</Text></View>
        <Text style={styles.name}>{user?.name || 'Patient'}</Text>
        <Text style={styles.email}>{user?.email || 'Email not added'}</Text>
        <View style={styles.patientTag}><Ionicons name="person-circle-outline" size={14} color={COLORS.primary}/><Text style={styles.patientTagText}>Patient account</Text></View>
      </View>

      <SectionTitle title="Personal & health information" />
      <View style={styles.card}>
        <Info icon="call-outline" label="Phone" value={user?.phone || 'Not added'} />
        <Info icon="card-outline" label="CNIC" value={user?.cnic || 'Not added'} />
        <Info icon="calendar-outline" label="Age" value={user?.age || 'Not added'} />
        <Info icon="person-outline" label="Gender" value={user?.gender || 'Not added'} />
        <Info icon="water-outline" label="Blood group" value={user?.bloodGroup || 'Not added'} />
        <Info icon="alert-circle-outline" label="Allergies" value={user?.allergies || 'None reported'} last />
      </View>

      <SectionTitle title="Account & care" />
      <FeatureCard icon="create-outline" title="Edit profile" subtitle="Update your personal and health details" onPress={() => navigation.navigate('EditProfile')} color={COLORS.primary} wide />
      <FeatureCard icon="time-outline" title="Medical history" subtitle="Review your saved health history" onPress={() => navigation.navigate('MedicalHistory')} color="#2563EB" wide />
      <FeatureCard icon="shield-checkmark-outline" title="Emergency contacts" subtitle="Review emergency assistance options" onPress={() => navigation.navigate('Emergency')} color={COLORS.danger} wide />
      <FeatureCard icon="settings-outline" title="Settings" subtitle="Language, notifications and privacy" onPress={() => navigation.navigate('Settings')} color="#7C5CE7" wide />
      <Text style={styles.note}>Keep your personal and medical information accurate. Only share it with trusted healthcare professionals.</Text>
    </Screen>
  );
}

function Info({ icon, label, value, last }) {
  return <View style={[styles.info, last && styles.lastInfo]}><View style={styles.infoIcon}><Ionicons name={icon} size={17} color={COLORS.primary}/></View><View style={styles.infoCopy}><Text style={styles.label}>{label}</Text><Text style={styles.value}>{String(value)}</Text></View></View>;
}

const styles = StyleSheet.create({
  pageTitle: { color: COLORS.text, fontSize: 22, fontWeight: '900', marginBottom: 13 },
  hero: { alignItems: 'center', backgroundColor: '#fff', borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.border, padding: 20 },
  avatar: { width: 72, height: 72, borderRadius: 25, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 24, fontWeight: '900' }, name: { color: COLORS.text, fontSize: 19, fontWeight: '900', marginTop: 10 }, email: { color: COLORS.muted, fontSize: 12, marginTop: 4 },
  patientTag: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: COLORS.tealSoft, borderRadius: 15, paddingHorizontal: 10, paddingVertical: 6, marginTop: 11 }, patientTagText: { color: COLORS.primaryDark, fontSize: 10, fontWeight: '800' },
  card: { backgroundColor: '#fff', borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 13, marginBottom: 12 },
  info: { flexDirection: 'row', alignItems: 'center', paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: COLORS.border }, lastInfo: { borderBottomWidth: 0 },
  infoIcon: { width: 34, height: 34, borderRadius: 11, backgroundColor: COLORS.tealSoft, alignItems: 'center', justifyContent: 'center' }, infoCopy: { flex: 1, marginLeft: 10 },
  label: { color: COLORS.muted, fontSize: 10.5, fontWeight: '700' }, value: { color: COLORS.text, fontWeight: '800', fontSize: 12, marginTop: 3 },
  note: { color: COLORS.muted, fontSize: 10.5, lineHeight: 16, textAlign: 'center', marginTop: 8, marginBottom: 10 }
});
