import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  useDerivedValue,
  interpolate,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../theme/theme';

interface AccordionProps {
  title: string;
  items: string[];
  isExclusion?: boolean;
}

export default function Accordion({ title, items, isExclusion = false }: AccordionProps) {
  const [expanded, setExpanded] = useState(false);
  const progress = useDerivedValue(() =>
    expanded ? withTiming(1, { duration: 300 }) : withTiming(0, { duration: 300 })
  );

  const bodyStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    // Note: Reanimated doesn't animate auto height perfectly without measure,
    // but for simple text lists, we can scale or just use opacity + max-height
    maxHeight: interpolate(progress.value, [0, 1], [0, 500]),
    marginTop: interpolate(progress.value, [0, 1], [0, spacing.m]),
  }));

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${interpolate(progress.value, [0, 1], [0, 180])}deg` }],
  }));

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.header}
        onPress={() => setExpanded(!expanded)}
      >
        <Text style={styles.title}>{title}</Text>
        <Animated.View style={iconStyle}>
          <Ionicons name="chevron-down" size={24} color={colors.text} />
        </Animated.View>
      </Pressable>
      <Animated.View style={[styles.body, bodyStyle]}>
        {items.map((item, index) => (
          <View key={index} style={styles.listItem}>
            <Ionicons
              name={isExclusion ? 'close-circle' : 'checkmark-circle'}
              size={20}
              color={isExclusion ? colors.error : colors.success}
              style={styles.listIcon}
            />
            <Text style={styles.listText}>{item}</Text>
          </View>
        ))}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    padding: spacing.m,
    borderRadius: borderRadius.m,
    marginBottom: spacing.s,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    ...typography.subtitle,
  },
  body: {
    overflow: 'hidden',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.s,
  },
  listIcon: {
    marginRight: spacing.s,
  },
  listText: {
    ...typography.body,
    flex: 1,
  },
});
