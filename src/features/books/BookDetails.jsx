import { View, Text } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import BooksDetailsHeader from './components/BooksDetailsHeader';

export default function BookDetails({ book }) {
  return (
    <SafeAreaView>
      <BooksDetailsHeader />
    </SafeAreaView>
  );
}
