import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import BookItem from '../../../components/BookItem';
import React from 'react';
import { FlashList } from '@shopify/flash-list';
import { CairoMedium, CairoSemiBold } from '../../../utils/fonts';
import { useAppTheme } from '../../../theme/ThemeContext';
import { useGetBooksQuery } from '../redux/booksApi';

export default function BooksList({ q }) {
  const { colors } = useAppTheme();
  const {
    data: books = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useGetBooksQuery({ q });

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text style={{ color: colors.label, fontFamily: CairoMedium }}>
          {error?.data ?? 'Something went wrong'}
        </Text>
        <Pressable onPress={refetch}>
          <Text style={{ color: colors.primary, fontFamily: CairoSemiBold }}>
            Retry
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlashList
        data={books}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <Text style={{ color: colors.label, fontFamily: CairoMedium }}>
            No books found
          </Text>
        }
        renderItem={({ item }) => <BookItem book={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 35, height: 300 },
  center: {
    marginTop: 35,
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
