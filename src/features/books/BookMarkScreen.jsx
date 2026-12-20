import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlashList } from '@shopify/flash-list';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import BookItem from '../../components/BookItem';
import { useAppTheme } from '../../theme/ThemeContext';
import { CairoMedium, CairoSemiBold } from '../../utils/fonts';
import SaveButton from './components/SaveButton';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function BookMarkScreen() {
  const { colors } = useAppTheme();
  const nav = useNavigation();
  const books = useSelector(state => state.bookmark.books);

  const header = (
    <Text style={[styles.title, { color: colors.title }]}>Saved Books</Text>
  );

  return (
    <SafeAreaView style={styles.container}>
      {books.length === 0 ? (
        <>
          {header}
          <View style={styles.empty}>
            <Icon name="bookmark-border" size={64} color={colors.label} />
            <Text style={[styles.emptyText, { color: colors.label }]}>
              No saved books yet
            </Text>
          </View>
        </>
      ) : (
        <FlashList
          ListHeaderComponent={header}
          showsVerticalScrollIndicator={false}
          numColumns={2}
          data={books}
          keyExtractor={item => item.id}
          renderItem={({ item, index }) => (
            <Animated.View
              entering={FadeInDown.springify().duration(600).delay(100 * index)}
            >
              <Pressable
                onPress={() => nav.navigate('bookDetails', { book: item })}
                style={styles.cell}
              >
                <View style={styles.card}>
                  <BookItem book={item} style={styles.gridItem} />
                  <SaveButton book={item} />
                </View>
              </Pressable>
            </Animated.View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24 },
  title: {
    fontFamily: CairoSemiBold,
    fontSize: 28,
    paddingVertical: 24,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  emptyText: {
    fontFamily: CairoMedium,
    fontSize: 16,
  },
  cell: {
    alignItems: 'center',
    marginBottom: 30,
  },
  card: { alignSelf: 'center' },
  gridItem: {
    marginEnd: 0,
  },
});
