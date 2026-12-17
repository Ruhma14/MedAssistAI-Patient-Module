import React from 'react';
import { StyleSheet, Text } from 'react-native';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import PrimaryButton from '../../components/common/PrimaryButton';
import { COLORS } from '../../theme';
export default function EmergencyAlertScreen({ navigation }) {
  return <Screen><Header title="Emergency Alert" navigation={navigation}/>
    <Text style={styles.note}>Automatic emergency SMS, push alerts, and contact notification are not configured in this version. To get help, use the Emergency Assistance screen to call local emergency services or a saved contact directly.</Text>
    <PrimaryButton title="Open Emergency Assistance" onPress={() => navigation.navigate('Emergency')}/>
  </Screen>;
}
const styles = StyleSheet.create({ note: { color: COLORS.muted, lineHeight: 21, padding: 16 } });
