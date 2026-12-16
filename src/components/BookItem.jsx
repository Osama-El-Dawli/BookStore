import { View, Text, Image, StyleSheet } from 'react-native';
import React from 'react';
import { CairoMedium, CairoSemiBold } from '../utils/fonts';
import { useAppTheme } from '../theme/ThemeContext';

export default function BookItem({ book }) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.book}>
      <Image
        style={styles.image}
        source={
          book.thumbnail
            ? { uri: book.thumbnail }
            : require('../assets/images/book.png')
        }
      />
      <Text
        numberOfLines={1}
        style={[styles.bookTitle, { color: colors.title }]}
      >
        {book.title}
      </Text>
      <Text
        numberOfLines={1}
        style={[styles.bookAuthor, { color: colors.label }]}
      >
        {book.authors.join(', ') || 'Unknown'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  book: { marginEnd: 34, width: 140 },
  image: {
    width: 140,
    height: 200,
    borderRadius: 20,
    boxShadow: '0px 7px 14px rgba(6, 7, 13, 0.05)',
  },
  bookTitle: { marginTop: 15, fontFamily: CairoSemiBold, fontSize: 16 },
  bookAuthor: { fontSize: 12, fontFamily: CairoMedium },
});
