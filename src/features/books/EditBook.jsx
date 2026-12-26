import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import React, { useState, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Pdf from 'react-native-pdf';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { useAppTheme } from '../../theme/ThemeContext';
import { CairoSemiBold } from '../../utils/fonts';
import PdfAnnotator, { ToolBar, TOOLS } from './components/EditTools';
import {
  getBookUri,
  saveBookUri,
  resetBook,
  ORIGINAL,
} from '../../storage/bookStorage';
import { addEditedBook } from '../../storage/localBooks';

export default function EditBook() {
  const nav = useNavigation();
  const route = useRoute();
  const localUri = route.params?.uri;
  const { colors } = useAppTheme();
  const [uri, setUri] = useState(() => localUri ?? getBookUri());
  const [tool, setTool] = useState(null);
  const currentPage = useRef(1);

  const handleDone = async newUri => {
    try {
      if (newUri !== uri) {
        if (localUri) {
          const from = newUri.replace('file://', '');
          const to = localUri.replace('file://', '');
          await ReactNativeBlobUtil.fs.cp(from, to);
          await ReactNativeBlobUtil.fs.unlink(from);
          addEditedBook({ uri: localUri, name: route.params.name });
        } else {
          saveBookUri(newUri);
          setUri(newUri);
        }
      }
    } catch (error) {
      console.log('Save error:', error);
      Alert.alert('Error', 'Could not save your changes');
    } finally {
      setTool(null);
    }
  };

  const handlePdfError = error => {
    console.log('PDF error:', error);
    if (!localUri && uri !== ORIGINAL) {
      resetBook();
      setUri(ORIGINAL);
    }
  };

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
          onDone={handleDone}
        />
      ) : (
        <>
          <Pdf
            source={{ uri, cache: false }}
            page={currentPage.current}
            onPageChanged={page => (currentPage.current = page)}
            onError={handlePdfError}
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
