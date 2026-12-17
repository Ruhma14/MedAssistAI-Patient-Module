import React from 'react';
import { Alert, StyleSheet, Switch, Text, View } from 'react-native';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import PrimaryButton from '../../components/common/PrimaryButton';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { COLORS, RADIUS } from '../../theme';

export default function SettingsScreen({ navigation }) {
  const { logout } = useAuth();
  const { language, setLanguage } = useLanguage();
  return (
    <Screen>
      <Header title="Settings" navigation={navigation} />
      <View style={styles.card}>
        <Text style={styles.title}>Preferences</Text>
        <View style={styles.row}><Text style={styles.label}>Language</Text><Text style={styles.value} onPress={() => setLanguage(language === 'English' ? 'اردو' : 'English')}>{language}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Appointment reminders</Text><Switch value onValueChange={() => Alert.alert('Notifications', 'Connect Firebase Cloud Messaging in the backend integration phase.')} /></View>
        <View style={styles.row}><Text style={styles.label}>Emergency alerts</Text><Switch value /></View>
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>Privacy & Security</Text>
        <Text style={styles.item}>Authentication and encrypted communication will be connected through the backend.</Text>
        <Text style={styles.item}>Location and wearable permissions should be requested only when needed.</Text>
      </View>
      <PrimaryButton title="Logout" variant="outline" onPress={() => logout()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginBottom: 12 },
  title: { color: COLORS.text, fontWeight: '900', fontSize: 16, marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  label: { color: COLORS.text, fontWeight: '700', flex: 1 },
  value: { color: COLORS.primary, fontWeight: '800' },
  item: { color: COLORS.muted, lineHeight: 20, marginBottom: 8 }
});
