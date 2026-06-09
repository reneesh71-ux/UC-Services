import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Dimensions, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography, borderRadius, shadows } from '../theme/theme';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width * 0.6;

const TRENDING_DATA = [
  {
    id: '1',
    title: 'Luxury Spa at Home',
    rating: '4.8 (120k)',
    price: 'From $49',
    image: require('../assets/spa_service_1781019145639.png'),
  },
  {
    id: '2',
    title: 'Smart Home Setup',
    rating: '4.9 (85k)',
    price: 'From $99',
    image: require('../assets/electrician_service_1781019160554.png'),
  },
];

export default function TrendingServices() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Trending Services</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {TRENDING_DATA.map((item) => (
          <Pressable 
            key={item.id} 
            style={styles.card}
            onPress={() => navigation.navigate('ServiceDetails')}
          >
            <Image source={item.image} style={styles.image} />
            <View style={styles.cardContent}>
              <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
              <Text style={styles.rating}>⭐ {item.rating}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.l,
  },
  sectionTitle: {
    ...typography.h3,
    marginHorizontal: spacing.m,
    marginBottom: spacing.m,
  },
  scrollContent: {
    paddingHorizontal: spacing.m,
    gap: spacing.m,
  },
  card: {
    width: ITEM_WIDTH,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.l,
    ...shadows.sm,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  cardContent: {
    padding: spacing.m,
  },
  title: {
    ...typography.subtitle,
    marginBottom: spacing.xs,
  },
  rating: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  price: {
    ...typography.subtitle,
    color: colors.primary,
  },
});
