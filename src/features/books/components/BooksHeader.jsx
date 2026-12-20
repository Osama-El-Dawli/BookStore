import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { CairoBold } from '../../../utils/fonts';
import { useAppTheme } from '../../../theme/ThemeContext';

export default function BooksHeader() {
  const { colors } = useAppTheme();
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.title }]}>Our Books</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 'row',
    paddingTop: 20,
    paddingBottom: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontFamily: CairoBold,
    fontSize: 28,
  },
});
