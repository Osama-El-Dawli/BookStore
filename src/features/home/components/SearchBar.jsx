import { View, Text, StyleSheet, TextInput, Pressable } from 'react-native';
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoRegular } from '../../../utils/fonts';
import { useAppTheme } from '../../../theme/ThemeContext';

export default function SearchBar({
  value,
  onChangeText,
  onClose,
  onSubmitEditing,
}) {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.lightSearch }]}>
      <Icon name={'search'} size={24} style={{ color: colors.search }} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmitEditing}
        cursorColor={colors.primary}
        selectionHandleColor={colors.primary}
        style={[styles.input, { color: colors.search }]}
        placeholder="Search"
        placeholderTextColor={colors.search}
      />
      {value ? (
        <Pressable onPress={onClose} hitSlop={8}>
          <Icon name={'close'} style={{ color: colors.search }} size={24} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: CairoRegular,
  },
});
