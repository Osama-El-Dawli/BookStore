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
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeInLeft, FadeInRight } from 'react-native-reanimated';

export default function BooksList({ q }) {
  const { colors } = useAppTheme();
  const {
    data: books = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useGetBooksQuery({ q });
  const nav = useNavigation();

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
        renderItem={({ item, index }) => (
          <Animated.View
            entering={FadeInRight.springify()
              .duration(600)
              .delay(300 * index)}
          >
            <Pressable
              onPress={() => {
                nav.navigate('bookDetails', { book: item });
              }}
            >
              <BookItem width={120} height={180} book={item} />
            </Pressable>
          </Animated.View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 35, marginBottom: 30 },
  center: {
    height: 200,
    marginTop: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
