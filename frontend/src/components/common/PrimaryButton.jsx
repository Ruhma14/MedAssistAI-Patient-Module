import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { COLORS, RADIUS } from '../../theme';

export default function PrimaryButton({ title, onPress, disabled = false, loading = false, variant = 'primary' }) {
  const danger = variant === 'danger';
  const outline = variant === 'outline';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        danger && styles.danger,
        outline && styles.outline,
        pressed && !disabled && styles.pressed,
        (disabled || loading) && styles.disabled
      ]}
    >
      {loading ? <ActivityIndicator color={outline ? COLORS.primary : '#fff'} /> : (
        <Text style={[styles.text, outline && styles.outlineText]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 50, borderRadius: RADIUS.md, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18, marginVertical: 6 },
  danger: { backgroundColor: COLORS.danger },
  outline: { backgroundColor: '#fff', borderWidth: 1, borderColor: COLORS.primary },
  text: { color: '#fff', fontSize: 15, fontWeight: '800' },
  outlineText: { color: COLORS.primary },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.5 }
});
