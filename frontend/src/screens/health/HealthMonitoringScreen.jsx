import React, { useCallback, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import PrimaryButton from '../../components/common/PrimaryButton';
import { getHealthMetrics, saveHealthMetrics } from '../../services/healthService';
import { COLORS, RADIUS } from '../../theme';

export default function HealthMonitoringScreen({ navigation }) {
  const [reading, setReading] = useState(null);
  const [heartRate, setHeartRate] = useState('');
  const [oxygen, setOxygen] = useState('');
  const [temperature, setTemperature] = useState('');
  const [steps, setSteps] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try { const result = await getHealthMetrics(); setReading(result); setError(''); }
    catch (e) { setError(e?.message || 'Could not load saved readings.'); }
  }, []);
  useFocusEffect(useCallback(() => { load(); }, [load]));

  const save = async () => {
    const raw = { heartRate, oxygen, temperature, steps };
    const payload = {};
    Object.entries(raw).forEach(([key, value]) => { if (value.trim() !== '') payload[key] = Number(value); });
    if (!Object.keys(payload).length) return Alert.alert('Enter a reading', 'Add at least one measurement you have actually taken.');
    if (Object.values(payload).some(value => !Number.isFinite(value) || value < 0)) return Alert.alert('Invalid reading', 'Enter valid positive numbers only.');
    setLoading(true);
    try {
      await saveHealthMetrics(payload);
      setHeartRate(''); setOxygen(''); setTemperature(''); setSteps('');
      await load();
      Alert.alert('Reading saved', 'Your measurement has been saved to your patient account in MongoDB.');
    } catch (e) { Alert.alert('Could not save reading', e?.message || 'Please try again.'); }
    finally { setLoading(false); }
  };

  const metrics = [
    { label: 'Heart rate', value: reading?.heartRate, unit: 'BPM', icon: 'heart-outline', color: '#E05B70', bg: '#FFF0F2' },
    { label: 'Blood oxygen', value: reading?.oxygen, unit: '%', icon: 'water-outline', color: '#2587C8', bg: COLORS.blueSoft },
    { label: 'Temperature', value: reading?.temperature, unit: '°C', icon: 'thermometer-outline', color: '#D97706', bg: COLORS.orangeSoft },
    { label: 'Steps', value: reading?.steps, unit: 'steps', icon: 'walk-outline', color: COLORS.primary, bg: COLORS.tealSoft }
  ];
  const field = (label, value, setter, placeholder) => <View style={styles.field} key={label}><Text style={styles.fieldLabel}>{label}</Text><TextInput value={value} onChangeText={setter} keyboardType="decimal-pad" placeholder={placeholder} placeholderTextColor="#9AAAB6" style={styles.input}/></View>;

  return (
    <Screen>
      <Header title="Health monitoring" navigation={navigation}/>
      <Text style={styles.title}>Your health readings</Text>
      <Text style={styles.subtitle}>Keep a record of measurements you take yourself.</Text>
      <View style={styles.notice}><Ionicons name="information-circle-outline" size={18} color={COLORS.primary}/><Text style={styles.noticeText}>Manual entries only. No wearable or medical device is connected.</Text></View>
      {!!error && <Text style={styles.error}>{error}</Text>}
      <View style={styles.grid}>{metrics.map(item => <View key={item.label} style={styles.metricCard}><View style={[styles.metricIcon, { backgroundColor: item.bg }]}><Ionicons name={item.icon} size={19} color={item.color}/></View><Text style={styles.metricLabel}>{item.label}</Text><Text style={styles.metricValue}>{item.value == null ? '—' : item.value}<Text style={styles.unit}>{item.value == null ? '' : ` ${item.unit}`}</Text></Text><Text style={styles.metricFoot}>{item.value == null ? 'No reading saved' : 'Latest saved entry'}</Text></View>)}</View>
      <View style={styles.formCard}><View style={styles.formHeading}><View><Text style={styles.formTitle}>Add a measurement</Text><Text style={styles.formSubtitle}>Enter a value from a real reading.</Text></View><View style={styles.addIcon}><Ionicons name="add" size={21} color={COLORS.primary}/></View></View><View style={styles.formGrid}>{field('Heart rate (BPM)', heartRate, setHeartRate, 'e.g. 76')}{field('Blood oxygen (%)', oxygen, setOxygen, 'e.g. 98')}{field('Temperature (°C)', temperature, setTemperature, 'e.g. 36.8')}{field('Steps', steps, setSteps, 'e.g. 2500')}</View><PrimaryButton title="Save reading" onPress={save} loading={loading}/></View>
      <Text style={styles.disclaimer}>These entries are user-provided and are not verified medical measurements. Do not use this screen for emergency assessment.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: COLORS.text, fontSize: 20, fontWeight: '900' }, subtitle: { color: COLORS.muted, fontSize: 12, marginTop: 4, marginBottom: 13 },
  notice: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: COLORS.blueSoft, padding: 11, borderRadius: 12, marginBottom: 13 }, noticeText: { flex: 1, color: COLORS.primaryDark, fontSize: 11, lineHeight: 16, fontWeight: '600' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }, metricCard: { width: '48.3%', backgroundColor: '#fff', borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, padding: 13, marginBottom: 10 },
  metricIcon: { width: 36, height: 36, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginBottom: 10 }, metricLabel: { color: COLORS.muted, fontSize: 11, fontWeight: '700' }, metricValue: { color: COLORS.text, fontSize: 22, fontWeight: '900', marginTop: 5 }, unit: { color: COLORS.muted, fontSize: 10, fontWeight: '700' }, metricFoot: { color: COLORS.muted, fontSize: 9.5, marginTop: 4 },
  formCard: { backgroundColor: '#fff', borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.border, padding: 15, marginTop: 7 }, formHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }, formTitle: { color: COLORS.text, fontSize: 16, fontWeight: '900' }, formSubtitle: { color: COLORS.muted, fontSize: 10.5, marginTop: 3 }, addIcon: { width: 35, height: 35, borderRadius: 12, backgroundColor: COLORS.tealSoft, alignItems: 'center', justifyContent: 'center' },
  formGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }, field: { width: '48%', marginBottom: 12 }, fieldLabel: { color: COLORS.text, fontSize: 10.5, fontWeight: '800', marginBottom: 6 }, input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 11, paddingHorizontal: 10, paddingVertical: 11, backgroundColor: '#FAFCFD', color: COLORS.text, fontSize: 12 },
  disclaimer: { color: COLORS.muted, fontSize: 10, lineHeight: 15, textAlign: 'center', marginTop: 13 }, error: { color: COLORS.danger, marginBottom: 10, fontSize: 12 }
});
