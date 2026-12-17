import React, { useState } from 'react';
import { Alert, StyleSheet, Text } from 'react-native';
import Screen from '../../components/common/Screen';
import Header from '../../components/common/Header';
import Input from '../../components/common/Input';
import PrimaryButton from '../../components/common/PrimaryButton';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../theme';

export default function RegisterScreen({ navigation }) {
  const { register, loading } = useAuth();
  const [form, setForm] = useState({
    name: '', email: '', phone: '', cnic: '', password: '', confirmPassword: '',
    age: '', gender: '', bloodGroup: '', allergies: '', conditions: ''
  });

  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const submit = async () => {
    if (!form.name || !form.email || !form.phone || !form.password) {
      return Alert.alert('Missing information', 'Please complete the required fields.');
    }
    if (form.password !== form.confirmPassword) {
      return Alert.alert('Password mismatch', 'Passwords do not match.');
    }
    if (form.password.length < 8) return Alert.alert('Password too short', 'Use at least 8 characters.');
    try { await register(form); } catch (error) { Alert.alert('Registration failed', error.message || 'Please check your details and backend connection.'); }
  };

  return (
    <Screen>
      <Header title="Create Account" navigation={navigation} />
      <Text style={styles.note}>Your profile information helps MedAssist AI personalize health guidance.</Text>
      <Input label="Full Name *" value={form.name} onChangeText={v => update('name', v)} placeholder="Full name" />
      <Input label="Email *" value={form.email} onChangeText={v => update('email', v)} keyboardType="email-address" autoCapitalize="none" placeholder="you@example.com" />
      <Input label="Phone Number *" value={form.phone} onChangeText={v => update('phone', v)} keyboardType="phone-pad" placeholder="03XX-XXXXXXX" />
      <Input label="CNIC" value={form.cnic} onChangeText={v => update('cnic', v)} keyboardType="number-pad" placeholder="XXXXX-XXXXXXX-X" />
      <Input label="Age" value={form.age} onChangeText={v => update('age', v)} keyboardType="number-pad" placeholder="22" />
      <Input label="Gender" value={form.gender} onChangeText={v => update('gender', v)} placeholder="Female / Male" />
      <Input label="Blood Group" value={form.bloodGroup} onChangeText={v => update('bloodGroup', v)} placeholder="B+" />
      <Input label="Allergies" value={form.allergies} onChangeText={v => update('allergies', v)} placeholder="e.g. Penicillin" />
      <Input label="Existing Health Conditions" value={form.conditions} onChangeText={v => update('conditions', v)} multiline placeholder="Mention any known conditions" />
      <Input label="Password *" value={form.password} onChangeText={v => update('password', v)} secureTextEntry placeholder="At least 8 characters" />
      <Input label="Confirm Password *" value={form.confirmPassword} onChangeText={v => update('confirmPassword', v)} secureTextEntry placeholder="Repeat password" />
      <PrimaryButton title="Create Account" onPress={submit} loading={loading} />
      <Text style={styles.footer}>Already registered? <Text style={styles.link} onPress={() => navigation.goBack()}>Login</Text></Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  note: { color: COLORS.muted, lineHeight: 20, marginBottom: 15 },
  footer: { textAlign: 'center', color: COLORS.muted, marginTop: 10, marginBottom: 25 },
  link: { color: COLORS.primary, fontWeight: '800' }
});
