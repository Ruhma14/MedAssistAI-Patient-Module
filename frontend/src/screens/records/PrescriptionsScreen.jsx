import React from 'react';
import { StyleSheet, Text } from 'react-native';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import { COLORS } from '../../theme';
export default function PrescriptionsScreen({ navigation }) {
  return <Screen><Header title="Prescriptions" navigation={navigation}/><Text style={styles.empty}>No verified prescriptions are available. Prescriptions must be supplied by an authorized clinician or medical-records service. Do not use this page as medication advice.</Text></Screen>;
}
const styles = StyleSheet.create({ empty: { color: COLORS.muted, lineHeight: 21, padding: 16 } });
