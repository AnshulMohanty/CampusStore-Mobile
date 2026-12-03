import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

// Explore tab: a simple "About CampusStore" screen (View, Text and ScrollView only).
export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>

        {/* ABOUT HEADER */}
        <View style={styles.header}>
          <Text style={styles.brand}>
            CAMPUSSTORE
          </Text>

          <Text style={styles.title}>
            About CampusStore
          </Text>

          <Text style={styles.subtitle}>
            Campus essentials for hostel life. Browse what&apos;s on the shelf before
            you walk over — browsing only, no checkout.
          </Text>
        </View>

        {/* HOW TO BROWSE */}
        <Text style={styles.sectionTitle}>
          How to browse
        </Text>

        <View style={styles.card}>
          <View style={styles.stepRow}>
            <Text style={styles.stepEmoji}>🔍</Text>
            <Text style={styles.stepText}>Type in the search box on Home to see what you&apos;re looking for.</Text>
          </View>

          <View style={styles.stepRow}>
            <Text style={styles.stepEmoji}>🗂️</Text>
            <Text style={styles.stepText}>Tap a category card to open its shelf.</Text>
          </View>

          <View style={styles.stepRowLast}>
            <Text style={styles.stepEmoji}>🛒</Text>
            <Text style={styles.stepText}>Tap ADD on a product — the cart is coming soon.</Text>
          </View>
        </View>

        {/* VISIT THE STORE */}
        <Text style={styles.sectionTitle}>
          Visit the store
        </Text>

        <View style={styles.card}>
          <View style={styles.stepRow}>
            <Text style={styles.stepEmoji}>📍</Text>
            <Text style={styles.stepText}>North Campus · Hostel Block C</Text>
          </View>

          <View style={styles.stepRow}>
            <Text style={styles.stepEmoji}>🏫</Text>
            <Text style={styles.stepText}>Student Centre, Ground Floor</Text>
          </View>

          <View style={styles.stepRowLast}>
            <Text style={styles.stepEmoji}>🕗</Text>
            <Text style={styles.stepText}>Open 8 AM – 11 PM, every day</Text>
          </View>
        </View>

        <Text style={styles.footer}>
          Built with Expo + React Native + TypeScript
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  content: {
    paddingBottom: 40,
  },

  // ABOUT HEADER
  header: {
    backgroundColor: '#1E3A8A',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },

  brand: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#FBBF24',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 4,
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: '#CBD5E1',
    marginTop: 8,
  },

  // SECTIONS
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 24,
    marginBottom: 10,
    marginHorizontal: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 14,
    marginHorizontal: 20,
  },

  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },

  stepRowLast: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },

  stepEmoji: {
    fontSize: 20,
    width: 36,
  },

  stepText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 21,
    color: '#0F172A',
  },

  footer: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 24,
  },
});
