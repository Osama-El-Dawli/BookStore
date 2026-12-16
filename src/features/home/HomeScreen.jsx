import { View, Text, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { useAppTheme } from '../../theme/ThemeContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import HomeHeader from './components/HomeHeader';
import SearchBar from './components/SearchBar';
import FilterList, { CATEGORIES } from './components/FilterList';
import BooksList from './components/BooksList';

export default function HomeScreen() {
  const [category, setCategory] = useState(CATEGORIES[0]);

  return (
    <SafeAreaView style={styles.container}>
      <HomeHeader />
      <SearchBar />
      <FilterList selected={category} onSelect={setCategory} />
      <BooksList q={`${category}`} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 30,
    flex: 1,
  },
});
