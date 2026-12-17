import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import SectionTitle from '../../components/common/SectionTitle';
import { useAuth } from '../../context/AuthContext';
import { COLORS, RADIUS } from '../../theme';

export default function MedicalHistoryScreen({ navigation }) {
  const { user } = useAuth();
  const display = value => Array.isArray(value) ? (value.join(', ') || 'Not provided') : (value || 'Not provided');
  return (
    <Screen>
      <Header title="Medical History" navigation={navigation} />
      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Patient Health Summary</Text>
        <Text style={styles.summaryText}>This page shows information saved in your patient profile. It does not invent clinical records.</Text>
      </View>
      <SectionTitle title="Current Health Information" />
      <View style={styles.card}>
        <Info label="Blood Group" value={user?.bloodGroup || 'Not provided'} />
        <Info label="Allergies" value={display(user?.allergies)} />
        <Info label="Health Conditions" value={display(user?.conditions)} />
      </View>
      <SectionTitle title="Previous Consultations" />
      <Text style={styles.details}>No consultation records are available. Doctor and clinical-record integration is required to display verified visits.</Text>
    </Screen>
  );
}
function Info({ label, value }) {
  return <View style={styles.infoRow}><Text style={styles.label}>{label}</Text><Text style={styles.value}>{value}</Text></View>;
}
const styles = StyleSheet.create({
  summary: { backgroundColor: COLORS.blueSoft, borderRadius: RADIUS.md, padding: 16, marginBottom: 4 },
  summaryTitle: { color: COLORS.primaryDark, fontWeight: '900', fontSize: 16 },
  summaryText: { color: COLORS.muted, lineHeight: 19, marginTop: 5 },
  card: { backgroundColor: '#fff', borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, padding: 14 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  label: { color: COLORS.muted, fontSize: 12, fontWeight: '700' },
  value: { color: COLORS.text, fontWeight: '800', flexShrink: 1, textAlign: 'right' },
  details: { color: COLORS.muted, lineHeight: 20, padding: 14 }
});
