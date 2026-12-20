import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '../../theme/ThemeContext';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoSemiBold } from '../../utils/fonts';
import Pdf from 'react-native-pdf';

export default function EditBook() {
  const nav = useNavigation();
  const { colors } = useAppTheme();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={() => nav.goBack()}
          hitSlop={10}
          style={styles.back}
        >
          <Icon name={'arrow-back'} color={colors.title} size={28} />
        </Pressable>
        <Text style={[styles.text, { color: colors.title }]}>Book Preview</Text>
      </View>
      <Pdf source={{ uri: 'bundle-assets://book.pdf' }} style={{ flex: 1 }} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingVertical: 18,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  back: {
    position: 'absolute',
    start: 20,
  },
  text: {
    fontFamily: CairoSemiBold,
    fontSize: 26,
    textAlign: 'center',
  },
});
