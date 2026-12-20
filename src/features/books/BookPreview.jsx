import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import WebView from 'react-native-webview';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '../../theme/ThemeContext';
import { CairoSemiBold } from '../../utils/fonts';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function BookPreview() {
  const { params } = useRoute();
  const { pdf } = params;
  const { colors } = useAppTheme();
  const nav = useNavigation();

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
      <WebView style={styles.webview} source={{ uri: pdf }} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  webview: { flex: 1 },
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
