import { View, Text, StyleSheet, Pressable } from 'react-native';
import React, { useState } from 'react';
import { CairoSemiBold } from '../../../utils/fonts';
import { useAppTheme } from '../../../theme/ThemeContext';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { toggleSave } from '../redux/savedSlice';

export default function BooksDetailsHeader({ book }) {
  const { colors } = useAppTheme();
  const nav = useNavigation();
  const dispatch = useDispatch();
  const isSaved = useSelector(state =>
    state.bookmark.books.some(b => b.id === book.id),
  );

  return (
    <View style={styles.container}>
      <Pressable hitSlop={8} onPress={() => nav.goBack()}>
        <Icon color={colors.title} name={'arrow-back'} size={28} />
      </Pressable>
      <Text style={[styles.title, { color: colors.title }]}>Book Details</Text>
      <Pressable hitSlop={8} onPress={() => dispatch(toggleSave(book))}>
        <Icon
          color={colors.primary}
          name={isSaved ? 'bookmark' : 'bookmark-border'}
          size={28}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontFamily: CairoSemiBold,
    fontSize: 28,
  },
});
