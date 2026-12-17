import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import PrimaryButton from '../../components/common/PrimaryButton';
import { COLORS, RADIUS } from '../../theme';

export default function DoctorProfileScreen({ route, navigation }) {
  const doctor = route.params?.doctor;
  return (
    <Screen>
      <Header title="Doctor Profile" navigation={navigation} />
      <View style={styles.profile}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{doctor?.name?.replace('Dr. ', '').split(' ').map(x => x[0]).join('').slice(0,2)}</Text></View>
        <Text style={styles.name}>{doctor?.name}</Text>
        <Text style={styles.specialty}>{doctor?.specialty}</Text>
        <Text style={styles.rating}>⭐ {doctor?.rating} • {doctor?.experience}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Clinic / Hospital</Text><Text style={styles.value}>{doctor?.hospital}</Text>
        <Text style={styles.label}>Location</Text><Text style={styles.value}>{doctor?.city}</Text>
        <Text style={styles.label}>Consultation Fee</Text><Text style={styles.value}>Rs. {doctor?.fee?.toLocaleString()}</Text>
        <Text style={styles.label}>About</Text><Text style={styles.body}>{doctor?.about}</Text>
      </View>
      <PrimaryButton title="Book Appointment" onPress={() => navigation.navigate('BookAppointment', { doctor })} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  profile: { backgroundColor: COLORS.blueSoft, borderRadius: RADIUS.lg, alignItems: 'center', padding: 25 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 24, fontWeight: '900' },
  name: { color: COLORS.text, fontSize: 22, fontWeight: '900', marginTop: 12 },
  specialty: { color: COLORS.muted, marginTop: 3 },
  rating: { color: COLORS.text, fontWeight: '700', marginTop: 7 },
  card: { backgroundColor: '#fff', borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, padding: 17, marginTop: 14 },
  label: { color: COLORS.muted, fontSize: 12, fontWeight: '700', marginTop: 9 },
  value: { color: COLORS.text, fontWeight: '800', marginTop: 3 },
  body: { color: COLORS.text, lineHeight: 20, marginTop: 4 }
});
