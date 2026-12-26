import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  ToastAndroid,
} from 'react-native';
import React, { useCallback, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  pick,
  keepLocalCopy,
  saveDocuments,
  types,
  isErrorWithCode,
  errorCodes,
} from '@react-native-documents/picker';
import { useAppTheme } from '../../theme/ThemeContext';
import { CairoMedium, CairoSemiBold } from '../../utils/fonts';
import { getEditedBooks, removeEditedBook } from '../../storage/localBooks';

export default function EditLocalBook() {
  const { colors } = useAppTheme();
  const nav = useNavigation();
  const [books, setBooks] = useState(getEditedBooks);

  useFocusEffect(
    useCallback(() => {
      setBooks(getEditedBooks());
    }, []),
  );

  const openBook = (uri, name) => nav.navigate('editBook', { uri, name });

  const handleChooseBook = async () => {
    try {
      const [file] = await pick({ type: [types.pdf] });
      const name = file.name ?? 'book.pdf';

      const [copy] = await keepLocalCopy({
        files: [{ uri: file.uri, fileName: name }],
        destination: 'documentDirectory',
      });

      const path = decodeURIComponent(copy.localUri.replace('file://', ''));
      openBook(`file://${path}`, name);
    } catch (error) {
      if (
        isErrorWithCode(error) &&
        error.code === errorCodes.OPERATION_CANCELED
      ) {
        return;
      }
      console.log(error);
      ToastAndroid.show('Could not open this file', ToastAndroid.SHORT);
    }
  };

  const handleDownload = async item => {
    try {
      const path = item.uri.replace('file://', '');
      const sourceUri = `file://${path
        .split('/')
        .map(encodeURIComponent)
        .join('/')}`;

      const [result] = await saveDocuments({
        sourceUris: [sourceUri],
        fileName: item.name,
        mimeType: 'application/pdf',
        copy: true,
      });

      ToastAndroid.show('Book saved successfully', ToastAndroid.SHORT);
      // Alert.alert('Done', 'Book saved successfully');
    } catch (error) {
      if (
        isErrorWithCode(error) &&
        error.code === errorCodes.OPERATION_CANCELED
      ) {
        return;
      }
      console.log(error);
      ToastAndroid.show('Could not save this file', ToastAndroid.SHORT);
    }
  };

  const handleDelete = uri => {
    removeEditedBook(uri);
    setBooks(getEditedBooks());
  };

  const renderBook = ({ item }) => (
    <Pressable
      onPress={() => openBook(item.uri, item.name)}
      style={[styles.item, { backgroundColor: colors.lightSearch }]}
    >
      <Icon name="picture-as-pdf" color={colors.primary} size={32} />
      <View style={styles.info}>
        <Text numberOfLines={1} style={[styles.name, { color: colors.title }]}>
          {item.name}
        </Text>
        <Text style={[styles.date, { color: colors.search }]}>
          {new Date(item.editedAt).toLocaleDateString()}
        </Text>
      </View>
      <Pressable hitSlop={8} onPress={() => handleDownload(item)}>
        <Icon
          style={styles.action}
          name="download"
          size={24}
          color={colors.title}
        />
      </Pressable>
      <Pressable hitSlop={8} onPress={() => handleDelete(item.uri)}>
        <Icon
          style={styles.action}
          name="delete"
          size={24}
          color={colors.primary}
        />
      </Pressable>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      {books.length ? (
        <>
          <Text style={[styles.heading, { color: colors.title }]}>
            Edited Books
          </Text>
          <FlashList
            style={styles.list}
            data={books}
            keyExtractor={item => item.uri}
            renderItem={renderBook}
            showsVerticalScrollIndicator={false}
          />
        </>
      ) : (
        <View style={styles.empty}>
          <Icon name="edit-document" color={colors.search} size={150} />
          <Text style={[styles.title, { color: colors.title }]}>
            Choose Book to Edit
          </Text>
        </View>
      )}
      <Pressable
        onPress={handleChooseBook}
        style={[styles.btn, { backgroundColor: colors.primary }]}
      >
        <Text style={styles.btnText}>Choose a book</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 34 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { marginTop: 20, fontFamily: CairoSemiBold, fontSize: 30 },
  heading: { fontFamily: CairoSemiBold, fontSize: 24, marginVertical: 16 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 24,
    borderRadius: 12,
    marginBottom: 12,
  },
  info: { flex: 1, marginStart: 12 },
  name: { fontFamily: CairoMedium, fontSize: 16 },
  date: { fontFamily: CairoMedium, fontSize: 12 },
  action: { padding: 4 },
  btn: {
    marginVertical: 24,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  btnText: { fontSize: 16, fontFamily: CairoMedium, color: '#fff' },
  list: {
    marginTop: 24,
  },
});
