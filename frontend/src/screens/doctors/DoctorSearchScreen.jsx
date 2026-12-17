import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import Input from '../../components/common/Input';
import DoctorCard from '../../components/cards/DoctorCard';
import { doctors } from '../../data/doctors';
import { COLORS, RADIUS } from '../../theme';

export default function DoctorSearchScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [specialty, setSpecialty] = useState('All');
  const specialties = ['All', 'General Physician', 'Dermatologist', 'Cardiologist'];
  const filtered = useMemo(() => doctors.filter(d => {
    const matchesSearch = `${d.name || ''} ${d.specialty || ''} ${d.city || ''} ${d.hospital || ''}`.toLowerCase().includes(search.trim().toLowerCase());
    const matchesSpecialty = specialty === 'All' || d.specialty === specialty;
    return matchesSearch && matchesSpecialty;
  }), [search, specialty]);

  return (
    <Screen>
      <Header title="Find a doctor" navigation={navigation}/>
      <View style={styles.heading}><Text style={styles.title}>Find the right care</Text><Text style={styles.subtitle}>Search verified doctors when the doctor directory is connected.</Text></View>
      <Input value={search} onChangeText={setSearch} placeholder="Doctor, specialty, clinic or city" />
      <Text style={styles.filterTitle}>SPECIALTY</Text>
      <View style={styles.filters}>{specialties.map(item => <Text key={item} onPress={() => setSpecialty(item)} style={[styles.filter, specialty === item && styles.activeFilter]}>{item === 'General Physician' ? 'General' : item}</Text>)}</View>
      <View style={styles.resultsRow}><Text style={styles.results}>Doctors</Text><Text style={styles.count}>{filtered.length} found</Text></View>
      {filtered.map(doctor => <DoctorCard key={doctor.id || doctor._id || doctor.name} doctor={doctor} onPress={() => navigation.navigate('DoctorProfile', { doctor })} />)}
      {!filtered.length && <View style={styles.empty}><Ionicons name="search-outline" size={30} color={COLORS.muted}/><Text style={styles.emptyTitle}>No doctors found</Text><Text style={styles.emptyText}>No verified doctor profiles are available from the connected backend yet. No sample doctors are shown.</Text></View>}
      <Text style={styles.disclaimer}>Only verified provider records should appear here. Contact your project team to connect the Doctor Module API.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: { marginBottom: 13 }, title: { color: COLORS.text, fontSize: 20, fontWeight: '900' }, subtitle: { color: COLORS.muted, fontSize: 12, marginTop: 4 },
  filterTitle: { color: COLORS.muted, fontSize: 10, fontWeight: '900', letterSpacing: 1, marginTop: 8, marginBottom: 8 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginBottom: 14 },
  filter: { color: COLORS.muted, backgroundColor: '#fff', borderWidth: 1, borderColor: COLORS.border, borderRadius: 18, paddingHorizontal: 11, paddingVertical: 8, fontSize: 10.5, fontWeight: '700', overflow: 'hidden' },
  activeFilter: { backgroundColor: COLORS.primary, color: '#fff', borderColor: COLORS.primary },
  resultsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 9 },
  results: { color: COLORS.text, fontSize: 16, fontWeight: '900' }, count: { color: COLORS.muted, fontSize: 11 },
  empty: { alignItems: 'center', backgroundColor: '#fff', borderRadius: RADIUS.md, padding: 25, marginTop: 8 },
  emptyTitle: { color: COLORS.text, fontWeight: '900', marginTop: 8 }, emptyText: { color: COLORS.muted, fontSize: 12, textAlign: 'center', marginTop: 5 },
  disclaimer: { color: COLORS.muted, fontSize: 10, lineHeight: 15, textAlign: 'center', marginTop: 12 }
});
