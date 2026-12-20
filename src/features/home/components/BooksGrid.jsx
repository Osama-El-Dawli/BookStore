import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  Pressable,
} from 'react-native';
import React from 'react';
import { FlashList } from '@shopify/flash-list';
import BookItem from '../../../components/BookItem';
import { useGetBooksQuery } from '../redux/booksApi';
import { useAppTheme } from '../../../theme/ThemeContext';
import { CairoMedium, CairoSemiBold } from '../../../utils/fonts';
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function BooksGrid({ q, headerList }) {
  const {
    data: books = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useGetBooksQuery({ q });
  const { colors } = useAppTheme();
  const nav = useNavigation();

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} size={'large'} />
      </View>
    );
  }

  if (isError) {
    return (
      <View>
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
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlashList
        ListHeaderComponent={headerList}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        data={books}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.springify().duration(600).delay(100* index)}>
            <Pressable
              onPress={() => {
                nav.navigate('bookDetails', { book: item });
              }}
              style={styles.cell}
            >
              <BookItem book={item} style={styles.gridItem} />
            </Pressable>
          </Animated.View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
  },
  cell: {
    alignItems: 'center',
    marginBottom: 30,
  },
  gridItem: {
    marginEnd: 0,
  },
});
