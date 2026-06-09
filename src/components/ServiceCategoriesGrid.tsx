import React from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { colors, spacing, typography, borderRadius } from '../theme/theme';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width - spacing.m * 2 - spacing.m * 3) / 4; // 4 items per row

const CATEGORIES = [
  { id: '1', name: 'Cleaning', icon: 'sparkles-outline' },
  { id: '2', name: 'AC Repair', icon: 'snow-outline' },
  { id: '3', name: 'Plumbing', icon: 'water-outline' },
  { id: '4', name: 'Electrician', icon: 'flash-outline' },
  { id: '5', name: 'Painting', icon: 'color-palette-outline' },
  { id: '6', name: 'Salon', icon: 'cut-outline' },
  { id: '7', name: 'Spa', icon: 'leaf-outline' },
  { id: '8', name: 'Massage', icon: 'body-outline' },
];

function CategoryItem({ item }: { item: typeof CATEGORIES[0] }) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPressIn={() => (scale.value = withSpring(0.95))}
      onPressOut={() => (scale.value = withSpring(1))}
      style={styles.itemContainer}
    >
      <Animated.View style={[styles.iconContainer, animatedStyle]}>
        <Ionicons name={item.icon as any} size={28} color={colors.primary} />
      </Animated.View>
      <Text style={styles.itemText} numberOfLines={1}>
        {item.name}
      </Text>
    </Pressable>
  );
}

export default function ServiceCategoriesGrid() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>What are you looking for?</Text>
      <View style={styles.grid}>
        {CATEGORIES.map((item) => (
          <CategoryItem key={item.id} item={item} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.m,
  },
  title: {
    ...typography.h3,
    marginBottom: spacing.m,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.m,
  },
  itemContainer: {
    width: ITEM_WIDTH,
    alignItems: 'center',
    marginBottom: spacing.s,
  },
  iconContainer: {
    width: ITEM_WIDTH,
    height: ITEM_WIDTH,
    backgroundColor: colors.accent,
    borderRadius: borderRadius.m,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.s,
  },
  itemText: {
    ...typography.caption,
    textAlign: 'center',
    color: colors.text,
  },
});
