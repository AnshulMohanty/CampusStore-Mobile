import React from 'react';

import {
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      style={styles.card}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
    >
      {/* CATEGORY IMAGE (light background shows if the image can't load) */}
      <Image
        source={{ uri: category.image }}
        style={styles.image}
        resizeMode="cover"
        accessibilityLabel={category.name}
      />

      {/* CATEGORY NAME */}
      <Text style={styles.name} numberOfLines={2}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 8,
    alignItems: 'center',
  },

  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 10,
    backgroundColor: '#E0E7FF',
  },

  name: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'center',
    lineHeight: 17,
    minHeight: 34,
    marginTop: 8,
  },
});
