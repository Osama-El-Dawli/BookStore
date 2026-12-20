import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { CairoSemiBold } from '../../../utils/fonts';
import { useAppTheme } from '../../../theme/ThemeContext';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function BooksDetailsHeader() {
  const { colors } = useAppTheme();
  return (
    <View style={styles.container}>
      <Icon color={colors.title} name={'arrow-back'} size={28} />
      <Text style={[styles.title, { color: colors.title }]}>Book Details</Text>
      <Icon color={colors.primary} name={'bookmark-border'} size={28} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 24,
    paddingHorizontal: 35,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontFamily: CairoSemiBold,
    fontSize: 28,
  },
});
