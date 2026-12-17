import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import { getSymptomHistory } from '../../services/aiService';
import { COLORS, RADIUS } from '../../theme';
export default function AIHistoryScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  useFocusEffect(useCallback(() => {
    let active = true;
    getSymptomHistory().then(rows => { if (active) { setItems(rows); setError(''); } })
      .catch(e => { if (active) setError(e.message || 'Unable to load history.'); });
    return () => { active = false; };
  }, []));
  return <Screen><Header title="AI History" navigation={navigation}/>
    {!!error && <Text style={styles.empty}>{error}</Text>}
    {!items.length && !error && <Text style={styles.empty}>No symptom guidance history saved to your account yet.</Text>}
    {items.map(item => <View key={item._id} style={styles.card}>
      <Text style={styles.title}>{item.symptoms}</Text>
      <Text style={styles.risk}>{item.risk === 'urgent' ? 'Urgent warning flag' : 'General guidance'}</Text>
      <Text style={styles.date}>{new Date(item.createdAt).toLocaleString()}</Text>
      <Text style={styles.note}>{item.recommendation}</Text>
    </View>)}
  </Screen>;
}
const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 16, borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, marginBottom: 10 },
  title: { color: COLORS.text, fontWeight: '900' }, risk: { color: COLORS.warning, fontWeight: '800', marginTop: 6 },
  date: { color: COLORS.muted, fontSize: 12, marginTop: 6 }, note: { color: COLORS.text, lineHeight: 19, marginTop: 10 },
  empty: { color: COLORS.muted, lineHeight: 21, padding: 16 }
});
