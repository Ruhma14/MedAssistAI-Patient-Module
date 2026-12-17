import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../../theme';

export default function DoctorCard({ doctor, onPress }) {
  const initials = String(doctor?.name || 'Doctor').replace(/^Dr\.?\s*/i, '').split(' ').filter(Boolean).map(x => x[0]).join('').slice(0, 2).toUpperCase();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.avatar}><Text style={styles.avatarText}>{initials}</Text></View>
      <View style={styles.info}>
        <Text style={styles.name}>{doctor?.name || 'Doctor'}</Text>
        <Text style={styles.specialty}>{doctor?.specialty || 'Healthcare professional'}</Text>
        <View style={styles.meta}><Ionicons name="star" size={13} color="#F59E0B"/><Text style={styles.metaText}>{doctor?.rating ?? '—'}</Text><Text style={styles.separator}>•</Text><Text style={styles.metaText}>{doctor?.experience || 'Experience not listed'}</Text></View>
        {!!doctor?.city && <View style={styles.location}><Ionicons name="location-outline" size={13} color={COLORS.muted}/><Text style={styles.locationText}>{doctor.city}</Text></View>}
        {!!doctor?.nextSlot && <Text style={styles.slot}>Listed next slot: {doctor.nextSlot}</Text>}
      </View>
      <Ionicons name="chevron-forward" size={19} color={COLORS.muted}/>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, padding: 13, flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar: { width: 54, height: 54, borderRadius: 18, backgroundColor: COLORS.tealSoft, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: COLORS.primaryDark, fontWeight: '900', fontSize: 16 },
  info: { flex: 1, marginHorizontal: 11 }, name: { fontWeight: '900', fontSize: 14, color: COLORS.text },
  specialty: { color: COLORS.muted, marginTop: 3, fontSize: 11.5 }, meta: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 6 },
  metaText: { color: COLORS.muted, fontSize: 10.5 }, separator: { color: COLORS.muted },
  location: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 5 }, locationText: { color: COLORS.muted, fontSize: 10.5 },
  slot: { color: COLORS.success, fontSize: 10.5, fontWeight: '800', marginTop: 5 }, pressed: { opacity: 0.8 }
});
