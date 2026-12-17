import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import PrimaryButton from '../../components/common/PrimaryButton';
import { COLORS, RADIUS } from '../../theme';

export default function AIResultScreen({ route, navigation }) {
  const result = route.params?.result || {};
  const high = result.risk === 'High';
  return (
    <Screen>
      <Header title="AI Analysis Result" navigation={navigation} />
      <View style={[styles.risk, high ? styles.high : styles.normal]}>
        <Text style={styles.riskLabel}>Risk Level</Text>
        <Text style={styles.riskValue}>{result.risk || 'Moderate'}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Preliminary Assessment</Text>
        <Text style={styles.value}>{result.concern || 'Possible common illness'}</Text>
        <Text style={styles.label}>Recommendation</Text>
        <Text style={styles.body}>{result.recommendation || 'Consider consulting a doctor if symptoms persist.'}</Text>
      </View>
      <PrimaryButton title="Find a Doctor" onPress={() => navigation.navigate('Doctors')} />
      <PrimaryButton title="Emergency Assistance" variant="danger" onPress={() => navigation.navigate('Emergency')} />
      <Text style={styles.disclaimer}>{result.disclaimer || 'This is preliminary AI guidance and is not a medical diagnosis.'}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  risk: { borderRadius: RADIUS.lg, padding: 22, alignItems: 'center', marginBottom: 15 },
  normal: { backgroundColor: COLORS.yellowSoft },
  high: { backgroundColor: COLORS.dangerSoft },
  riskLabel: { color: COLORS.muted, fontWeight: '700' },
  riskValue: { fontSize: 28, fontWeight: '900', color: COLORS.text, marginTop: 4 },
  card: { backgroundColor: '#fff', borderRadius: RADIUS.md, padding: 18, borderWidth: 1, borderColor: COLORS.border },
  label: { color: COLORS.muted, fontSize: 12, fontWeight: '700', marginTop: 8 },
  value: { color: COLORS.text, fontSize: 18, fontWeight: '900', marginTop: 4 },
  body: { color: COLORS.text, lineHeight: 21, marginTop: 5 },
  disclaimer: { color: COLORS.muted, fontSize: 11, lineHeight: 17, marginTop: 12, textAlign: 'center' }
});
