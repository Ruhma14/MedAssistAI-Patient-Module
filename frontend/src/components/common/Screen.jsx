import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { COLORS, SPACING } from '../../theme';

export default function Screen({ children, scroll = true, contentStyle }) {
  if (!scroll) return <View style={[styles.container, contentStyle]}>{children}</View>;
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, contentStyle]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.md, paddingBottom: 40 }
});
