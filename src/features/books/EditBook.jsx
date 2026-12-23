import { View, Text, StyleSheet, Pressable } from 'react-native';
import React, { useState, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '../../theme/ThemeContext';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoSemiBold } from '../../utils/fonts';
import Pdf from 'react-native-pdf';
import PdfAnnotator, { ToolBar, TOOLS } from './components/EditTools';
import {
  getBookUri,
  saveBookUri,
  resetBook,
  ORIGINAL,
} from '../../storage/bookStorage';

export default function EditBook() {
  const nav = useNavigation();
  const { colors } = useAppTheme();
  const [uri, setUri] = useState(getBookUri);
  const [tool, setTool] = useState(null); // null = reading mode
  const currentPage = useRef(1);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={() => nav.goBack()}
          hitSlop={10}
          style={styles.back}
        >
          <Icon name="arrow-back" color={colors.title} size={28} />
        </Pressable>
        <Text style={[styles.text, { color: colors.title }]}>Book Preview</Text>
      </View>

      {tool ? (
        <PdfAnnotator
          uri={uri}
          page={currentPage.current}
          initialTool={tool}
          colors={colors}
          onDone={newUri => {
            if (newUri !== uri) saveBookUri(newUri);
            setUri(newUri);
            setTool(null);
          }}
        />
      ) : (
        <>
          <Pdf
            source={{ uri, cache: false }}
            page={currentPage.current}
            onPageChanged={page => (currentPage.current = page)}
            onError={e => {
              console.log('PDF error:', e);
              if (uri !== ORIGINAL) {
                resetBook();
                setUri(ORIGINAL);
              }
            }}
            style={styles.pdf}
          />
          <ToolBar
            buttons={TOOLS.map(t => ({ ...t, onPress: () => setTool(t.id) }))}
            colors={colors}
          />
        </>
      )}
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
  pdf: { flex: 1 },
});
