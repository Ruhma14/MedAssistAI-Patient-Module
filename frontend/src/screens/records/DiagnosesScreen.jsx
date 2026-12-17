import React from 'react';
import { StyleSheet, Text } from 'react-native';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import { COLORS } from '../../theme';
export default function DiagnosesScreen({ navigation }) {
  return <Screen><Header title="Diagnoses" navigation={navigation}/><Text style={styles.empty}>No verified diagnosis records are available. Records will appear here after integration with the authorized doctor/medical-records service.</Text></Screen>;
}
const styles = StyleSheet.create({ empty: { color: COLORS.muted, lineHeight: 21, padding: 16 } });
