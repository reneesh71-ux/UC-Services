import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows } from '../theme/theme';

const DATES = [
  { id: '1', day: 'Mon', date: '12' },
  { id: '2', day: 'Tue', date: '13' },
  { id: '3', day: 'Wed', date: '14' },
  { id: '4', day: 'Thu', date: '15' },
  { id: '5', day: 'Fri', date: '16' },
];

const TIMES = [
  '09:00 AM', '11:00 AM', '01:00 PM', '03:00 PM', '05:00 PM'
];

export default function CheckoutScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [selectedDate, setSelectedDate] = useState(DATES[0].id);
  const [selectedTime, setSelectedTime] = useState(TIMES[0]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Select Date & Time</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>When should the professional arrive?</Text>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateScroll}>
          {DATES.map((item) => {
            const isSelected = selectedDate === item.id;
            return (
              <Pressable
                key={item.id}
                style={[styles.dateCard, isSelected && styles.dateCardSelected]}
                onPress={() => setSelectedDate(item.id)}
              >
                <Text style={[styles.dateDay, isSelected && styles.textSelected]}>{item.day}</Text>
                <Text style={[styles.dateNum, isSelected && styles.textSelected]}>{item.date}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={styles.sectionTitle}>Select Time Slot</Text>
        <View style={styles.timeGrid}>
          {TIMES.map((time, index) => {
            const isSelected = selectedTime === time;
            return (
              <Pressable
                key={index}
                style={[styles.timeCard, isSelected && styles.timeCardSelected]}
                onPress={() => setSelectedTime(time)}
              >
                <Text style={[styles.timeText, isSelected && styles.textSelected]}>{time}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.summaryContainer}>
          <Text style={styles.summaryTitle}>Bill Details</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Item Total</Text>
            <Text style={styles.summaryText}>$149.00</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Taxes & Fees</Text>
            <Text style={styles.summaryText}>$15.00</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryTotal}>Total to Pay</Text>
            <Text style={styles.summaryTotal}>$164.00</Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, spacing.m) }]}>
        <View style={styles.footerInfo}>
          <Text style={styles.footerTotal}>$164.00</Text>
          <Text style={styles.footerSub}>View detailed bill</Text>
        </View>
        <Pressable 
          style={styles.payButton}
          onPress={() => alert('Proceed to Payment Gateway')}
        >
          <Text style={styles.payButtonText}>Proceed</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: spacing.xs,
  },
  headerTitle: {
    ...typography.h3,
  },
  scrollContent: {
    padding: spacing.m,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.m,
    marginTop: spacing.s,
  },
  dateScroll: {
    gap: spacing.m,
    marginBottom: spacing.xl,
  },
  dateCard: {
    width: 60,
    height: 80,
    borderRadius: borderRadius.m,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  dateCardSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dateDay: {
    ...typography.caption,
    marginBottom: spacing.xs,
  },
  dateNum: {
    ...typography.h3,
  },
  textSelected: {
    color: colors.background,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.m,
    marginBottom: spacing.xl,
  },
  timeCard: {
    paddingVertical: spacing.s,
    paddingHorizontal: spacing.m,
    borderRadius: borderRadius.round,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  timeCardSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  timeText: {
    ...typography.body,
  },
  summaryContainer: {
    backgroundColor: colors.surface,
    padding: spacing.m,
    borderRadius: borderRadius.l,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  summaryTitle: {
    ...typography.subtitle,
    marginBottom: spacing.m,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.s,
  },
  summaryText: {
    ...typography.body,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.s,
  },
  summaryTotal: {
    ...typography.h3,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.m,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    ...shadows.md,
  },
  footerInfo: {
    flex: 1,
  },
  footerTotal: {
    ...typography.h3,
  },
  footerSub: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  payButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.m,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.l,
  },
  payButtonText: {
    ...typography.subtitle,
    color: colors.background,
  },
});
