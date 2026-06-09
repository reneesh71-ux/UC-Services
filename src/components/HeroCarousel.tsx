import React from 'react';
import { View, StyleSheet, Dimensions, ImageBackground, Text } from 'react-native';
import Animated, { useSharedValue, useAnimatedScrollHandler, useAnimatedStyle, interpolate, Extrapolation } from 'react-native-reanimated';
import { colors, spacing, borderRadius, typography, shadows } from '../theme/theme';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width - spacing.m * 2;
const ITEM_HEIGHT = 200;

const CAROUSEL_DATA = [
  {
    id: '1',
    title: 'Expert Home Cleaning',
    subtitle: 'Up to 50% off on your first booking',
    image: require('../assets/home_cleaning_hero_1781019120217.png'),
  },
  {
    id: '2',
    title: 'Premium AC Repair',
    subtitle: 'Stay cool this summer',
    image: require('../assets/ac_repair_hero_1781019133516.png'),
  },
];

export default function HeroCarousel() {
  const scrollX = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        snapToInterval={ITEM_WIDTH + spacing.m}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: spacing.m }}
      >
        {CAROUSEL_DATA.map((item, index) => {
          return (
            <View key={item.id} style={styles.itemContainer}>
              <ImageBackground
                source={item.image}
                style={styles.image}
                imageStyle={styles.imageStyle}
              >
                <View style={styles.overlay}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.subtitle}>{item.subtitle}</Text>
                </View>
              </ImageBackground>
            </View>
          );
        })}
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: ITEM_HEIGHT,
    marginBottom: spacing.l,
  },
  itemContainer: {
    width: ITEM_WIDTH,
    height: ITEM_HEIGHT,
    marginRight: spacing.m,
    ...shadows.md,
  },
  image: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  imageStyle: {
    borderRadius: borderRadius.l,
  },
  overlay: {
    padding: spacing.m,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderBottomLeftRadius: borderRadius.l,
    borderBottomRightRadius: borderRadius.l,
  },
  title: {
    ...typography.h2,
    color: colors.background,
  },
  subtitle: {
    ...typography.body,
    color: colors.accent,
    marginTop: spacing.xs,
  },
});
