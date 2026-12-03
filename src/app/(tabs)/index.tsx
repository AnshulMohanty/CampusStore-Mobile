import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import CategoryCard from '@/components/CategoryCard';
import { categories, type Category } from '@/data/categories';


export default function HomeScreen() {
  // Controlled search: the TextInput shows whatever is in this state.
  const [searchQuery, setSearchQuery] = useState('');

  // useRouter is a Hook, so it is called at the top level of the component.
  const router = useRouter();

  const clearSearch = () => {
    setSearchQuery('');
  };

  // Called by CategoryCard with the category that was tapped:
  // open the one dynamic screen, /category/[id], for that category.
  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    // Only the top edge: the tab bar already handles the bottom of the screen.
    <SafeAreaView style={styles.container} edges={['top']}>

      {/* CAMPUS HEADER */}
      <View style={styles.header}>

        <View style={styles.topRow}>
          <View style={styles.brandContainer}>
            <Text style={styles.brand}>
              CAMPUSSTORE
            </Text>

            <Text style={styles.tagline}>
              Ready for your next class
            </Text>
          </View>

          <View style={styles.profileIcon}>
            <Text style={styles.profileEmoji}>
              🎒
            </Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>
            📍
          </Text>

          <View style={styles.locationDetails}>
            <Text style={styles.locationTitle}>
              North Campus
            </Text>

            <Text style={styles.address}>
              Hostel Block C
            </Text>
          </View>
        </View>
      </View>

      {/* SEARCH SECTION (controlled with useState) */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>

          <Text style={styles.searchIcon}>
            🔍
          </Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles…"
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            accessibilityLabel="Search CampusStore"
          />

          {/* CLEAR BUTTON — only when there is text */}
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearButton}
              onPress={clearSearch}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Text style={styles.clearText}>
                ✕
              </Text>
            </Pressable>
          )}
        </View>

        {/* SEARCH PREVIEW — only when the trimmed text is not empty (no filtering yet) */}
        {searchQuery.trim().length > 0 && (
          <Text style={styles.searchPreview}>
            Searching for: {searchQuery.trim()}
          </Text>
        )}
      </View>

      {/* SCROLLABLE MAIN CONTENT */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* CATEGORY SECTION */}
        <View style={styles.categorySection}>

          <Text style={styles.sectionTitle}>
            Shop by Category
          </Text>

          <Text style={styles.introText}>
            Everything a hostel day needs — stationery for lectures, snacks for
            late-night study, bottles for the walk to class. Tap a category to
            start browsing.
          </Text>

          {/* CATEGORY GRID — built from the categories array */}
          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <View key={category.id} style={styles.categoryWrapper}>
                <CategoryCard
                  category={category}
                  onPress={handleCategoryPress}
                />
              </View>
            ))}
          </View>

        </View>

        {/* STORE INFO CARD */}
        <View style={styles.infoCard}>

          <View style={styles.infoIcon}>
            <Text style={styles.infoEmoji}>
              🕗
            </Text>
          </View>

          <View style={styles.infoDetails}>
            <Text style={styles.infoTitle}>
              Open 8 AM – 11 PM
            </Text>

            <Text style={styles.infoText}>
              Student Centre, Ground Floor
            </Text>
          </View>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  // CAMPUS HEADER
  header: {
    backgroundColor: '#1E3A8A',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  brandContainer: {
    flex: 1,
  },

  brand: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#FBBF24',
  },

  tagline: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 4,
  },

  profileIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },

  profileEmoji: {
    fontSize: 24,
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
  },

  locationIcon: {
    fontSize: 20,
    marginRight: 8,
  },

  locationDetails: {
    flex: 1,
  },

  locationTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  address: {
    fontSize: 13,
    color: '#CBD5E1',
    marginTop: 2,
  },

  // SEARCH SECTION
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
  },

  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
    paddingVertical: 0,
  },

  clearButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },

  clearText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#64748B',
  },

  searchPreview: {
    fontSize: 13,
    color: '#1E3A8A',
    fontWeight: '600',
    marginTop: 8,
    marginLeft: 4,
  },

  // SCROLL VIEW
  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },

  // CATEGORY SECTION
  categorySection: {
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 8,
  },

  introText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#64748B',
  },

  // CATEGORY GRID (3 columns: each wrapper is a third of the row)
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 12,
    marginTop: 16,
    marginHorizontal: -6,
  },

  categoryWrapper: {
    width: '33.33%',
    paddingHorizontal: 6,
  },

  // STORE INFO CARD
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 14,
  },

  infoIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FBBF24',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  infoEmoji: {
    fontSize: 22,
  },

  infoDetails: {
    flex: 1,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  infoText: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
});
