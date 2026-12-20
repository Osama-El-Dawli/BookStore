import { View, Text, StyleSheet, Pressable } from 'react-native';
import React, { useState } from 'react';
import { CairoSemiBold } from '../../../utils/fonts';
import { useAppTheme } from '../../../theme/ThemeContext';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

export default function BooksDetailsHeader() {
  const { colors } = useAppTheme();
  const [saved, setSaved] = useState(false);
  const nav = useNavigation();

  return (
    <View style={styles.container}>
      <Pressable onPress={() => nav.goBack()}>
        <Icon color={colors.title} name={'arrow-back'} size={28} />
      </Pressable>
      <Text style={[styles.title, { color: colors.title }]}>Book Details</Text>
      <Pressable onPress={() => setSaved(!saved)}>
        <Icon
          color={colors.primary}
          name={saved ? 'bookmark' : 'bookmark-border'}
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
