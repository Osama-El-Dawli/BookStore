import { View, Text, StyleSheet, TextInput } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoRegular } from '../../../utils/fonts';
import { useAppTheme } from '../../../theme/ThemeContext';

export default function SearchBar() {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.lightSearch }]}>
      <Icon name={'search'} size={24} style={{ color: colors.search }} />
      <TextInput
        cursorColor={colors.primary}
        selectionHandleColor={colors.primary}
        style={[styles.input, { color: colors.search }]}
        placeholder="Search"
        placeholderTextColor={{ color: colors.search }}
      />
      <Icon name={'mic'} style={{ color: colors.search }} size={24} />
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
