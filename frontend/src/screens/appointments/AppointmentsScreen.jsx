import React, { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import PrimaryButton from '../../components/common/PrimaryButton';
import { getAppointments, cancelAppointment } from '../../services/appointmentService';
import { COLORS, RADIUS } from '../../theme';

export default function AppointmentsScreen({ navigation }) {
  const [tab, setTab] = useState('Upcoming');
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    try { const data = await getAppointments(); setItems(Array.isArray(data) ? data : []); setError(''); }
    catch (e) { setError(e?.message || 'Could not load appointments.'); }
    finally { setLoading(false); }
  }, []);
  useFocusEffect(useCallback(() => { load(); }, [load]));
  const statuses = { Upcoming: 'booked', Completed: 'completed', Cancelled: 'cancelled' };
  const list = items.filter(a => a.status === statuses[tab]);
  const cancel = async id => {
    try { await cancelAppointment(id); await load(); }
    catch (e) { Alert.alert('Unable to cancel', e?.message || 'Please try again.'); }
  };
  return (
    <Screen>
      <Header title="My appointments" navigation={navigation}/>
      <Text style={styles.heading}>Your care schedule</Text>
      <Text style={styles.subheading}>Review and manage appointments saved to your patient account.</Text>
      <View style={styles.tabs}>{['Upcoming', 'Completed', 'Cancelled'].map(item => <Text key={item} onPress={() => setTab(item)} style={[styles.tab, tab === item && styles.active]}>{item}</Text>)}</View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {loading ? <Text style={styles.empty}>Loading appointments…</Text> : list.map(item => (
        <View key={item._id} style={styles.card}>
          <View style={styles.cardTop}><View style={styles.calendar}><Ionicons name="calendar-outline" size={21} color={COLORS.primary}/></View><View style={styles.cardTitle}><Text style={styles.doctor}>{item.doctorName || 'Doctor'}</Text><Text style={styles.specialty}>{item.specialty || 'Consultation'}</Text></View><View style={[styles.status, item.status === 'cancelled' && styles.cancelled]}><Text style={[styles.statusText, item.status === 'cancelled' && styles.cancelledText]}>{item.status}</Text></View></View>
          <View style={styles.divider}/>
          <Text style={styles.time}>{item.appointmentAt ? new Date(item.appointmentAt).toLocaleString() : 'Date not available'}</Text>
          {!!item.reason && <Text style={styles.reason}>{item.reason}</Text>}
          {item.status === 'booked' && <PrimaryButton title="Cancel appointment" variant="outline" onPress={() => Alert.alert('Cancel appointment?', 'This will update the appointment status in your patient database.', [{ text: 'Keep', style: 'cancel' }, { text: 'Cancel appointment', style: 'destructive', onPress: () => cancel(item._id) }])}/>}
        </View>
      ))}
      {!loading && !list.length && !error && <View style={styles.emptyCard}><Ionicons name="calendar-clear-outline" size={31} color={COLORS.muted}/><Text style={styles.emptyTitle}>No {tab.toLowerCase()} appointments</Text><Text style={styles.empty}>Your appointments will appear here after you book one.</Text></View>}
      <PrimaryButton title="Find a doctor" onPress={() => navigation.navigate('Doctors')}/>
      <Text style={styles.note}>Appointments are saved to your MongoDB patient account. Booking does not confirm availability with a real clinic or doctor.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: { color: COLORS.text, fontSize: 20, fontWeight: '900' }, subheading: { color: COLORS.muted, fontSize: 12, marginTop: 4, marginBottom: 15 },
  tabs: { flexDirection: 'row', backgroundColor: '#EAF0F4', borderRadius: 13, padding: 4, marginBottom: 14 },
  tab: { flex: 1, textAlign: 'center', paddingVertical: 10, color: COLORS.muted, fontWeight: '800', fontSize: 11, overflow: 'hidden', borderRadius: 10 },
  active: { backgroundColor: COLORS.primary, color: '#fff' },
  card: { backgroundColor: '#fff', borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, padding: 14, marginBottom: 11 },
  cardTop: { flexDirection: 'row', alignItems: 'center' }, calendar: { width: 43, height: 43, borderRadius: 13, backgroundColor: COLORS.tealSoft, alignItems: 'center', justifyContent: 'center' },
  cardTitle: { flex: 1, marginLeft: 10 }, doctor: { color: COLORS.text, fontSize: 14, fontWeight: '900' }, specialty: { color: COLORS.muted, fontSize: 11, marginTop: 3 },
  status: { backgroundColor: COLORS.greenSoft, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 5 }, statusText: { color: COLORS.success, fontSize: 9, fontWeight: '900', textTransform: 'uppercase' },
  cancelled: { backgroundColor: COLORS.dangerSoft }, cancelledText: { color: COLORS.danger }, divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 12 },
  time: { color: COLORS.primaryDark, fontWeight: '800', fontSize: 12 }, reason: { color: COLORS.muted, fontSize: 11, marginTop: 7, marginBottom: 10 },
  emptyCard: { backgroundColor: '#fff', borderRadius: RADIUS.md, padding: 25, alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: COLORS.border },
  emptyTitle: { color: COLORS.text, fontWeight: '900', marginTop: 9 }, empty: { color: COLORS.muted, textAlign: 'center', marginTop: 7, fontSize: 11 },
  error: { color: COLORS.danger, marginBottom: 10 }, note: { color: COLORS.muted, fontSize: 10, textAlign: 'center', marginTop: 12, lineHeight: 15 }
});
