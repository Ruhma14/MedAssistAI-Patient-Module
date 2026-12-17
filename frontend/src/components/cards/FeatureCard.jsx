import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../../theme';

export default function FeatureCard({ icon, title, subtitle, onPress, color = COLORS.primary, wide = false, compact = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}${subtitle ? `. ${subtitle}` : ''}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, compact && styles.compact, wide && styles.wide, pressed && styles.pressed]}
    >
      <View style={[styles.iconBox, compact && styles.compactIcon, { backgroundColor: `${color}18` }]}>
        <Ionicons name={icon} size={compact ? 23 : 25} color={color} />
      </View>
      <View style={styles.text}>
        <Text style={styles.title} numberOfLines={2}>{title}</Text>
        {!!subtitle && <Text style={styles.subtitle} numberOfLines={2}>{subtitle}</Text>}
      </View>
      <Ionicons name="chevron-forward" size={17} color={COLORS.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: '100%', minHeight: 86, backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: 13, marginBottom: 10, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  wide: { width: '100%' },
  compact: { width: '48.5%', minHeight: 118, padding: 13, alignItems: 'flex-start', flexDirection: 'column', justifyContent: 'space-between' },
  iconBox: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  compactIcon: { width: 42, height: 42 },
  text: { flex: 1, marginHorizontal: 10 },
  title: { color: COLORS.text, fontSize: 13.5, fontWeight: '800' },
  subtitle: { color: COLORS.muted, fontSize: 11.5, marginTop: 4, lineHeight: 16 },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] }
});
