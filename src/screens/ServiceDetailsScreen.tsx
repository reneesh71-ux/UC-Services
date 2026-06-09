import React from 'react';
import { View, Text, StyleSheet, ScrollView, ImageBackground, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../theme/theme';
import Accordion from '../components/Accordion';
import BottomActionBar from '../components/BottomActionBar';

export default function ServiceDetailsScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <ImageBackground
          source={require('../assets/home_cleaning_hero_1781019120217.png')}
          style={styles.headerImage}
        >
          <View style={styles.headerOverlay}>
            <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={24} color={colors.primary} />
            </Pressable>
          </View>
        </ImageBackground>

        <View style={styles.content}>
          <Text style={styles.title}>Expert Home Cleaning</Text>
          <Text style={styles.rating}>⭐ 4.8 (120k reviews)</Text>
          
          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>What's included</Text>
          <Accordion
            title="Standard Inclusions"
            items={[
              'Deep cleaning of all rooms',
              'Dusting and wiping of surfaces',
              'Floor mopping and vacuuming',
              'Bathroom and kitchen sanitization',
            ]}
          />

          <Text style={styles.sectionTitle}>What's excluded</Text>
          <Accordion
            title="Exclusions"
            isExclusion
            items={[
              'Cleaning of interior of appliances (fridge, oven)',
              'Moving heavy furniture',
              'Exterior window cleaning',
            ]}
          />
        </View>
      </ScrollView>

      <BottomActionBar
        price="$149"
        time="3 hrs"
        onBookPress={() => navigation.navigate('Checkout')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  headerImage: {
    width: '100%',
    height: 300,
  },
  headerOverlay: {
    flex: 1,
    padding: spacing.m,
    paddingTop: 50, // safe area approx
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: colors.surface,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: spacing.m,
  },
  title: {
    ...typography.h2,
    marginBottom: spacing.xs,
  },
  rating: {
    ...typography.body,
    color: colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.l,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.m,
    marginTop: spacing.s,
  },
});
