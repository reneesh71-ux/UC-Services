import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography, shadows } from '../theme/theme';

export default function SearchBar() {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={20} color={colors.textSecondary} style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder="Search for services (e.g. AC Repair)"
        placeholderTextColor={colors.textSecondary}
      />
      <View style={styles.micContainer}>
        <Ionicons name="mic" size={20} color={colors.primary} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: spacing.m,
    marginVertical: spacing.s,
    paddingHorizontal: spacing.m,
    height: 50,
    borderRadius: borderRadius.l,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  icon: {
    marginRight: spacing.s,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.text,
  },
  micContainer: {
    padding: spacing.xs,
    backgroundColor: colors.accent,
    borderRadius: borderRadius.round,
  },
});
