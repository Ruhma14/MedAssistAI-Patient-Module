import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Screen from '../../components/common/Screen';
import Input from '../../components/common/Input';
import PrimaryButton from '../../components/common/PrimaryButton';
import { useAuth } from '../../context/AuthContext';
import { COLORS } from '../../theme';

export default function LoginScreen({ navigation }) {
  const { login, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async () => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password) {
      Alert.alert('Missing information', 'Please enter your registered email address and password.');
      return;
    }

    try {
      await login({ email: normalizedEmail, password });
    } catch (error) {
      const message = error?.message || 'Unable to sign in. Please try again.';
      Alert.alert(
        'Login failed',
        `${message}\n\nIf this is your first time using this backend database, select Create Account first. Previous demo/local accounts are not automatically available in MongoDB.`
      );
    }
  };

  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.logo}>
        <Ionicons name="medical" size={34} color="#fff" />
      </View>
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>Sign in to access your personal health assistant.</Text>
      <View style={styles.form}>
        <Input
          label="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          placeholder="you@example.com"
        />
        <Input
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="Your password"
        />
        <Text
          style={styles.forgot}
          onPress={() => Alert.alert(
            'Password reset',
            'Password reset is not implemented yet. For this development version, contact your project administrator.'
          )}
        >
          Forgot Password?
        </Text>
        <PrimaryButton title="Login" onPress={submit} loading={loading} />
        <Text style={styles.signup}>
          Don't have an account?{' '}
          <Text style={styles.link} onPress={() => navigation.navigate('Register')}>
            Create Account
          </Text>
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { justifyContent: 'center', flexGrow: 1 },
  logo: {
    width: 70, height: 70, borderRadius: 22, backgroundColor: COLORS.primary,
    alignItems: 'center', justifyContent: 'center', marginBottom: 20
  },
  title: { fontSize: 30, fontWeight: '900', color: COLORS.text },
  subtitle: { color: COLORS.muted, lineHeight: 21, marginTop: 7, marginBottom: 26 },
  form: { marginTop: 10 },
  forgot: { color: COLORS.primary, fontWeight: '700', textAlign: 'right', marginVertical: 5 },
  signup: { textAlign: 'center', color: COLORS.muted, marginTop: 18 },
  link: { color: COLORS.primary, fontWeight: '800' }
});
