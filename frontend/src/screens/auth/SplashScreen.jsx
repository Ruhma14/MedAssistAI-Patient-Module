import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => navigation.replace('Login'), 1200);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.logo}><Ionicons name="medical" size={62} color="#fff" /></View>
      <Text style={styles.title}>MedAssist AI</Text>
      <Text style={styles.subtitle}>AI-Powered Personal Medical Assistant</Text>
      <Text style={styles.loading}>Preparing your care experience...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, alignItems: 'center', justifyContent: 'center', padding: 30 },
  logo: { width: 110, height: 110, borderRadius: 35, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  title: { marginTop: 22, fontSize: 30, fontWeight: '900', color: COLORS.text },
  subtitle: { marginTop: 8, textAlign: 'center', color: COLORS.muted, fontSize: 14 },
  loading: { position: 'absolute', bottom: 60, color: COLORS.muted, fontSize: 12 }
});
