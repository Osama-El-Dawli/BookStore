import { View, Text, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { useAppTheme } from '../../theme/ThemeContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeHeader from './components/HomeHeader';
import SearchBar from './components/SearchBar';
import FilterList, { CATEGORIES } from './components/FilterList';
import BooksList from './components/BooksList';
import BooksGrid from './components/BooksGrid';
import { CairoSemiBold } from '../../utils/fonts';

export default function HomeScreen() {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const { colors } = useAppTheme();

  return (
    <SafeAreaView style={styles.container}>
      <BooksGrid
        q={'programming'}
        headerList={() => (
          <>
            <HomeHeader />
            <SearchBar />
            <FilterList selected={category} onSelect={setCategory} />
            <BooksList q={`${category}`} />
            <Text style={[styles.gridTitle, { color: colors.title }]}>
              New Arrivals
            </Text>
          </>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 30,
    flex: 1,
  },
  gridTitle: {
    fontFamily: CairoSemiBold,
    fontSize: 24,
    marginBottom: 24,
  },
});
