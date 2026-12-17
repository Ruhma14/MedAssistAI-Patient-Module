import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import FeatureCard from '../../components/cards/FeatureCard';
import SectionTitle from '../../components/common/SectionTitle';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../theme';

export default function RecordsScreen({ navigation }) {
  const { user } = useAuth();
  return (
    <Screen>
      <Header title="Medical Records" navigation={navigation} />
      <Text style={styles.note}>AI conversations, appointment history, diagnoses, prescriptions and health information are kept together for review before a consultation.</Text>
      <FeatureCard icon="time-outline" title="Medical History" subtitle="Previous consultations and health summary" onPress={() => navigation.navigate('MedicalHistory')} color={COLORS.primary} wide />
      <FeatureCard icon="chatbubbles-outline" title="AI History" subtitle="Previous symptom analyses" onPress={() => navigation.navigate('AIHistory')} color={COLORS.secondary} wide />
      <FeatureCard icon="medkit-outline" title="Diagnoses" subtitle="Doctor diagnoses and notes" onPress={() => navigation.navigate('Diagnoses')} color="#B45309" wide />
      <FeatureCard icon="document-text-outline" title="Prescriptions" subtitle="Digital prescriptions and instructions" onPress={() => navigation.navigate('Prescriptions')} color={COLORS.primary} wide />
      <SectionTitle title="Patient Health Information" />
      <View style={styles.card}>
        <Info label="CNIC" value={user?.cnic || 'Not added'} />
        <Info label="Blood Group" value={user?.bloodGroup || 'Not added'} />
        <Info label="Allergies" value={user?.allergies || 'None reported'} />
        <Info label="Conditions" value={user?.conditions || 'None reported'} />
      </View>
    </Screen>
  );
}

function Info({ label, value }) {
  return <View style={styles.infoRow}><Text style={styles.label}>{label}</Text><Text style={styles.value}>{value}</Text></View>;
}

const styles = StyleSheet.create({
  note: { color: COLORS.muted, lineHeight: 20, marginBottom: 12 },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border },
  infoRow: { paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  label: { color: COLORS.muted, fontSize: 12, fontWeight: '700' },
  value: { color: COLORS.text, fontWeight: '800', marginTop: 3 }
});
