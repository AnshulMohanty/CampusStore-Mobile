import React from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams } from 'expo-router';

import { categories } from '@/data/categories';

// ONE dynamic screen for every category: /category/1, /category/2, … /category/999
export default function CategoryScreen() {
  // Read the [id] part of the URL (always a string).
  const { id } = useLocalSearchParams<{ id: string }>();

  // find returns the matching category, or undefined if the id is unknown.
  const category = categories.find((item) => item.id === id);

  return (
    // The Stack header already covers the top, so only protect the bottom edge.
    <SafeAreaView style={styles.container} edges={['bottom']}>

      {/* HEADER TITLE: category name, or a fallback when it is missing */}
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        // FOUND: show the selected category
        <ScrollView contentContainerStyle={styles.content}>

          <View style={styles.heroCard}>
            <Image
              source={{ uri: category.image }}
              style={styles.heroImage}
              resizeMode="cover"
              accessibilityLabel={category.name}
            />

            <Text style={styles.title}>
              {category.name}
            </Text>

            <Text style={styles.idText}>
              Category ID: {id}
            </Text>
          </View>

          {/* PRODUCTS PLACEHOLDER (products arrive in Assignment 4) */}
          <View style={styles.placeholderCard}>
            <Text style={styles.placeholderEmoji}>
              🛍️
            </Text>

            <Text style={styles.placeholderTitle}>
              Products coming next
            </Text>

            <Text style={styles.placeholderText}>
              The {category.name} shelf is being stocked. Check back in the next update.
            </Text>
          </View>

        </ScrollView>
      ) : (
        // NOT FOUND: unknown id such as /category/999 — no crash
        <View style={styles.notFound}>
          <Text style={styles.notFoundEmoji}>
            🧭
          </Text>

          <Text style={styles.notFoundTitle}>
            Category not found
          </Text>

          <Text style={styles.notFoundText}>
            We couldn&apos;t find category &quot;{id}&quot;. Go back and pick one from Home.
          </Text>
        </View>
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  // FOUND: CATEGORY CARD
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },

  heroImage: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 10,
    backgroundColor: '#E0E7FF',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 14,
  },

  idText: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },

  // FOUND: PRODUCTS PLACEHOLDER
  placeholderCard: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FBBF24',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    marginTop: 16,
  },

  placeholderEmoji: {
    fontSize: 32,
  },

  placeholderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 8,
  },

  placeholderText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
  },

  // NOT FOUND
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },

  notFoundEmoji: {
    fontSize: 48,
  },

  notFoundTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 12,
  },

  notFoundText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
  },
});
