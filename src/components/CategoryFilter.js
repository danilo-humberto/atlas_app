import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

import styles from './CategoryFilter.styles';

export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {categories.map((category) => {
          const isActive = selectedCategory === category;

          return (
            <TouchableOpacity
              key={category}
              activeOpacity={0.85}
              onPress={() => onSelectCategory(category)}
              style={[styles.button, isActive && styles.buttonActive]}
            >
              <Text style={[styles.label, isActive && styles.labelActive]}>
                {category}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
