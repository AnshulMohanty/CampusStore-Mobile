import React from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams } from 'expo-router';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

// ONE dynamic screen for every category: /category/1, /category/2, … /category/999
export default function CategoryScreen() {
  // Read the [id] part of the URL (always a string).
  const { id } = useLocalSearchParams<{ id: string }>();

  // find returns the matching category, or undefined if the id is unknown.
  const category = categories.find((item) => item.id === id);

  // filter returns EVERY product whose categoryId matches (maybe none).
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // ADD is only a placeholder: a product-specific alert, no cart state.
  const handleAdd = (product: Product) => {
    Alert.alert(
      'Cart coming soon 🛒',
      `${product.name} (₹${product.price}) will be addable once the cart launches.`
    );
  };

  return (
    // The Stack header already covers the top, so only protect the bottom edge.
    <SafeAreaView style={styles.container} edges={['bottom']}>

      {/* HEADER TITLE: category name, or a fallback when it is missing */}
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        // FOUND: category header + its products
        <ScrollView contentContainerStyle={styles.content}>

          <View style={styles.categoryHeader}>
            <Image
              source={{ uri: category.image }}
              style={styles.categoryImage}
              resizeMode="cover"
              accessibilityLabel={category.name}
            />

            <View style={styles.categoryInfo}>
              <Text style={styles.title}>
                {category.name}
              </Text>

              <Text style={styles.countText}>
                {categoryProducts.length} products available
              </Text>
            </View>
          </View>

          {/* PRODUCT GRID — one reusable ProductCard per filtered product */}
          <View style={styles.productGrid}>
            {categoryProducts.map((product) => (
              <View key={product.id} style={styles.productWrapper}>
                <ProductCard product={product} onAdd={handleAdd} />
              </View>
            ))}
          </View>

          {/* NO PRODUCTS (a proper empty state comes with FlatList in A5) */}
          {categoryProducts.length === 0 && (
            <Text style={styles.noProducts}>
              No products yet in {category.name}.
            </Text>
          )}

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

  // FOUND: CATEGORY HEADER
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
  },

  categoryImage: {
    width: 56,
    height: 56,
    borderRadius: 10,
    backgroundColor: '#E0E7FF',
  },

  categoryInfo: {
    flex: 1,
    marginLeft: 12,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  countText: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },

  // FOUND: PRODUCT GRID (2 columns: each wrapper is half the row)
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 12,
    marginHorizontal: -6,
  },

  productWrapper: {
    width: '50%',
    paddingHorizontal: 6,
  },

  noProducts: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 24,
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
