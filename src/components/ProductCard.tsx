import React from 'react';

import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

// Reusable card for ANY product. It only displays data and reports the ADD tap;
// the parent screen decides what ADD actually does.
export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>

      {/* PRODUCT IMAGE (light background shows if the image can't load) */}
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="cover"
        accessibilityLabel={product.name}
      />

      {/* NAME (max 2 lines) + PACK SIZE */}
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>

      <Text style={styles.quantity}>
        {product.quantity}
      </Text>

      {/* PRICE + ADD BUTTON */}
      <View style={styles.priceRow}>
        <Text style={styles.price}>
          ₹{product.price}
        </Text>

        <Pressable
          style={styles.addButton}
          onPress={() => onAdd(product)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}
        >
          <Text style={styles.addText}>
            ADD
          </Text>
        </Pressable>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 12,
  },

  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 10,
    backgroundColor: '#E0E7FF',
  },

  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
    lineHeight: 20,
    minHeight: 40,
    marginTop: 10,
  },

  quantity: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  addButton: {
    backgroundColor: '#FBBF24',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },

  addText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: 0.5,
  },
});
