import React from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

// ONE dynamic screen for every category: /category/1, /category/2, … /category/999
export default function CategoryScreen() {
  // Read the [id] part of the URL (always a string).
  const { id } = useLocalSearchParams<{ id: string }>();

  // Hooks go at the top level of the component.
  const router = useRouter();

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
        // FOUND: a two-column FlatList of this category's products
        <FlatList
          data={categoryProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}

          // HEADER: scrolls with the list
          ListHeaderComponent={
            <View style={styles.listHeader}>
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
          }

          // ONE CARD PER PRODUCT: renderItem receives { item }
          renderItem={({ item }) => (
            <View style={styles.productWrapper}>
              <ProductCard product={item} onAdd={handleAdd} />
            </View>
          )}

          // EMPTY: a real category that has no products yet (e.g. Campus Merch)
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyEmoji}>
                📦
              </Text>

              <Text style={styles.emptyTitle}>
                No products in {category.name} yet
              </Text>

              <Text style={styles.emptyText}>
                New stock drops every Monday — check back soon.
              </Text>
            </View>
          }
        />
      ) : (
        // NOT FOUND: unknown id such as /category/999 — a different view, no crash
        <View style={styles.notFound}>
          <Text style={styles.notFoundEmoji}>
            🧭
          </Text>

          <Text style={styles.notFoundTitle}>
            Category not found
          </Text>

          <Text style={styles.notFoundText}>
            We couldn&apos;t find category &quot;{id}&quot;.
          </Text>

          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Back to Home"
          >
            <Text style={styles.backButtonText}>
              Back to Home
            </Text>
          </Pressable>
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

  // FLATLIST
  listContent: {
    padding: 16,
    paddingBottom: 32,
    flexGrow: 1,
  },

  // each row of 2 cards
  row: {
    gap: 12,
    marginBottom: 12,
  },

  // maxWidth stops a lonely last card (odd count) from stretching full width
  productWrapper: {
    flex: 1,
    maxWidth: '48.5%',
  },

  // LIST HEADER
  listHeader: {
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

  // EMPTY CATEGORY (inside the list, under the header)
  emptyBox: {
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FBBF24',
    borderStyle: 'dashed',
    borderRadius: 14,
    padding: 24,
  },

  emptyEmoji: {
    fontSize: 40,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A',
    textAlign: 'center',
    marginTop: 8,
  },

  emptyText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
  },

  // NOT FOUND (full screen, no list)
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },

  notFoundEmoji: {
    fontSize: 56,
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

  backButton: {
    backgroundColor: '#1E3A8A',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginTop: 20,
  },

  backButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
