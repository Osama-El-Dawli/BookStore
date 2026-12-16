import { View, Text, StyleSheet, Pressable } from 'react-native';
import React, { useState } from 'react';
import { FlashList } from '@shopify/flash-list';
import { CairoRegular } from '../../../utils/fonts';
import { useAppTheme } from '../../../theme/ThemeContext';

export const CATEGORIES = ['Novel', 'Self-love', 'Science', 'Romance', 'Crime'];

export default function FilterList({ selected, onSelect }) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.container}>
      <FlashList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={CATEGORIES}
        extraData={selected}
        keyExtractor={item => item}
        renderItem={({ item }) => {
          const isSelected = selected === item;
          return (
            <Pressable
              hitSlop={8}
              style={{ marginEnd: 30 }}
              onPress={() => onSelect(item)}
            >
              <Text
                style={[
                  styles.item,
                  { color: isSelected ? colors.title : colors.label },
                  isSelected && { borderBottomColor: colors.primary },
                ]}
              >
                {item}
              </Text>
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 34,
  },
  item: {
    fontSize: 16,
    fontFamily: CairoRegular,
    paddingBottom: 4,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
});
