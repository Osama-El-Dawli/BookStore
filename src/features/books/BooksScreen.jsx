import { View, Text } from 'react-native';
import React from 'react';
import BooksGrid from '../home/components/BooksGrid';
import { SafeAreaView } from 'react-native-safe-area-context';
import BooksHeader from './components/BooksHeader';

export default function BooksScreen() {
  return (
    <SafeAreaView style={{ flex: 1, paddingHorizontal: 34 }}>
      <BooksHeader />
      <BooksGrid q={'all'} />
    </SafeAreaView>
  );
}
