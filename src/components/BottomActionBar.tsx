import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius, shadows } from '../theme/theme';

interface BottomActionBarProps {
  price: string;
  time: string;
  onBookPress: () => void;
}

export default function BottomActionBar({ price, time, onBookPress }: BottomActionBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, spacing.m) }]}>
      <View style={styles.infoContainer}>
        <Text style={styles.price}>{price}</Text>
        <Text style={styles.time}>{time}</Text>
      </View>
      <Pressable style={styles.button} onPress={onBookPress}>
        <Text style={styles.buttonText}>Book Now</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.m,
    paddingTop: spacing.m,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    ...shadows.md,
  },
  infoContainer: {
    flex: 1,
  },
  price: {
    ...typography.h3,
    color: colors.primary,
  },
  time: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.m,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.l,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    ...typography.subtitle,
    color: colors.background,
  },
});
