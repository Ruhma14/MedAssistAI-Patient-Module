import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import { COLORS, RADIUS } from '../../theme';
export default function ConnectDeviceScreen({ navigation }) {
  return <Screen><Header title="Connect Wearable" navigation={navigation}/>
    <View style={styles.card}><View style={styles.icon}><Ionicons name="watch-outline" size={50} color={COLORS.primary}/></View>
      <Text style={styles.title}>Bluetooth health device</Text>
      <Text style={styles.status}>Not connected</Text>
      <Text style={styles.note}>No wearable device is connected in this build. Health readings can be entered manually and are saved to your authenticated MongoDB account. Bluetooth integration requires device testing and a supported BLE implementation.</Text>
    </View>
  </Screen>;
}
const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.border, padding: 25, alignItems: 'center' },
  icon: { width: 95, height: 95, borderRadius: 30, backgroundColor: COLORS.blueSoft, alignItems: 'center', justifyContent: 'center' },
  title: { color: COLORS.text, fontSize: 21, fontWeight: '900', marginTop: 15 },
  status: { color: COLORS.muted, fontWeight: '800', marginTop: 15 },
  note: { color: COLORS.muted, fontSize: 12, lineHeight: 18, marginTop: 15, textAlign: 'center' }
});
