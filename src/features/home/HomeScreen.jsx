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
  const [text, setText] = useState('');
  const [search, setSearch] = useState('');

  const handleChangeText = value => {
    setText(value);
    if (!value) setSearch('');
  };

  const handleSubmit = () => setSearch(text.trim());

  const handleClose = () => {
    setText('');
    setSearch('');
  };

  const header = (
    <>
      <HomeHeader />
      <SearchBar
        value={text}
        onChangeText={handleChangeText}
        onSubmitEditing={handleSubmit}
        onClose={handleClose}
      />
      {!search && (
        <>
          <FilterList selected={category} onSelect={setCategory} />
          <BooksList q={`${category}`} />
        </>
      )}
      <Text
        style={[
          styles.gridTitle,
          { color: colors.title },
          search && { marginTop: 24 },
        ]}
      >
        {search ? `Results for "${search}"` : 'New Arrivals'}
      </Text>
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <BooksGrid q={search || 'programming'} headerList={header} />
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
