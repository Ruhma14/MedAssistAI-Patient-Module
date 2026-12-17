import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../../theme';

export default function MetricCard({ metric }) {
  return (
    <View style={styles.card}>
      <View style={[styles.icon, { backgroundColor: `${metric.color}14` }]}>
        <Ionicons name={metric.icon} size={20} color={metric.color} />
      </View>
      <Text style={styles.label}>{metric.label}</Text>
      <Text style={styles.value}>{metric.value} <Text style={styles.unit}>{metric.unit}</Text></Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', backgroundColor: '#fff', borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, padding: 14, marginBottom: 10 },
  icon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  label: { color: COLORS.muted, fontSize: 12, fontWeight: '700' },
  value: { color: COLORS.text, fontSize: 20, fontWeight: '900', marginTop: 5 },
  unit: { fontSize: 11, color: COLORS.muted, fontWeight: '700' }
});
