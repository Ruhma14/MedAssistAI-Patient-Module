import React, { useState } from 'react';
import { Alert, Linking, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import PrimaryButton from '../../components/common/PrimaryButton';
import { getCurrentLocation } from '../../services/emergencyService';
import { COLORS, RADIUS } from '../../theme';
import { useAuth } from '../../context/AuthContext';

export default function EmergencyScreen({ navigation }) {
  const [location, setLocation] = useState(null);
  const { user } = useAuth();
  const contacts = user?.emergencyContacts || [];
  const locate = async () => {
    const result = await getCurrentLocation();
    setLocation(result);
    if (result.permissionDenied) Alert.alert('Location permission needed', 'Allow location permission to read your phone location.');
    else if ( result.error) Alert.alert('Location unavailable', 'Check that Location is enabled and try again.');
    else Alert.alert('Location ready', 'Your phone location is displayed below. The app does not automatically transmit it.');
  };
  return <Screen>
    <Header title="Emergency Assistance" navigation={navigation}/>
    <View style={styles.warning}>
      <View style={styles.icon}><Ionicons name="warning-outline" size={34} color={COLORS.danger}/></View>
      <Text style={styles.title}>Need immediate help?</Text>
      <Text style={styles.body}>If this is a life-threatening emergency, call local emergency services now. This app does not automatically send SMS or emergency alerts.</Text>
    </View>
    <View style={styles.card}>
      <Text style={styles.label}>Current Phone Location</Text>
      <Text style={styles.value}>{location?.label || 'Not loaded yet'}</Text>
      <PrimaryButton title="Get Current Location" onPress={locate} variant="outline"/>
    </View>
    <View style={styles.contacts}>
      <View style={styles.row}><Text style={styles.label}>Your Emergency Contacts</Text><Text style={styles.editLink} onPress={() => navigation.navigate('EditProfile')}>Edit</Text></View>
      {contacts.length ? contacts.map((contact,index) => <View key={`${contact.phone}-${index}`} style={styles.contactRow}>
        <Text style={styles.contact}>{contact.name}{contact.relation ? ` • ${contact.relation}` : ''} • {contact.phone}</Text>
        <Text style={styles.link} onPress={() => Linking.openURL(`tel:${contact.phone}`)}>Call</Text>
      </View>) : <Text style={styles.muted}>No emergency contacts saved. Add them in Edit Profile.</Text>}
    </View>
    <View style={styles.card}>
      <Text style={styles.label}>Pakistan Emergency Help</Text>
      <Text style={styles.value}>Rescue 1122</Text>
      <Text style={styles.muted}>Call 1122 where Rescue 1122 service is available; otherwise contact your local emergency service.</Text>
      <Text style={styles.link} onPress={() => Linking.openURL('tel:1122')}>Call 1122</Text>
    </View>
    <Text style={styles.note}>Calls are initiated by you. No message, location share, or push notification is sent automatically.</Text>
  </Screen>;
}
const styles = StyleSheet.create({
  warning: { backgroundColor: COLORS.dangerSoft, borderRadius: RADIUS.lg, padding: 20, alignItems: 'center' },
  icon: { width: 66, height: 66, borderRadius: 33, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  title: { color: COLORS.text, fontSize: 21, fontWeight: '900', marginTop: 12 },
  body: { color: COLORS.muted, textAlign: 'center', lineHeight: 19, marginTop: 7 },
  card: { backgroundColor: '#fff', borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginTop: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { color: COLORS.muted, fontSize: 12, fontWeight: '700' },
  value: { color: COLORS.text, fontWeight: '900', fontSize: 16, marginTop: 6 },
  muted: { color: COLORS.muted, marginTop: 5, fontSize: 12 },
  link: { color: COLORS.primary, fontWeight: '800', marginTop: 10 },
  editLink: { color: COLORS.primary, fontWeight: '900', fontSize: 12 },
  contacts: { backgroundColor: '#fff', borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.border, padding: 16, marginTop: 12 },
  contactRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  contact: { color: COLORS.text, marginTop: 9, fontWeight: '700', flex: 1 },
  note: { color: COLORS.muted, fontSize: 11, lineHeight: 17, textAlign: 'center', marginTop: 12 }
});
