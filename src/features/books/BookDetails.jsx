import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import BooksDetailsHeader from './components/BooksDetailsHeader';
import { useNavigation, useRoute } from '@react-navigation/native';
import { CairoMedium, CairoRegular, CairoSemiBold } from '../../utils/fonts';
import { useAppTheme } from '../../theme/ThemeContext';
import Animated, { FadeInDown, FadeInLeft } from 'react-native-reanimated';

export default function BookDetails() {
  const { params } = useRoute();
  const { book } = params;
  const { colors, isDark } = useAppTheme();
  const nav = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <BooksDetailsHeader book={book} />
        <Animated.View entering={FadeInLeft.duration(600)} style={styles.book}>
          <Image
            width={220}
            height={300}
            style={[styles.image]}
            source={
              book.thumbnail
                ? { uri: book.thumbnail }
                : require('../../assets/images/book.png')
            }
          />
          <View style={styles.texts}>
            <Text style={[styles.title, { color: colors.title }]}>
              {book.title}
            </Text>
            <Text style={[styles.authors, { color: colors.label }]}>
              {book.authors.join(', ') || 'Unkown'}
            </Text>
            <Text style={[styles.rate, { color: colors.title }]}>
              ⭐ {book.rating}
            </Text>
          </View>
        </Animated.View>
        <Animated.View entering={FadeInDown.duration(600)}>
          <Text
            style={[
              styles.rate,
              {
                color: colors.title,
                paddingTop: 35,
                fontFamily: CairoSemiBold,
              },
            ]}
          >
            About the author
          </Text>
          <Text style={[styles.rate, { color: colors.label }]}>
            {book.authors.join(', ') || 'Unknown'} was an American writer, best
            known for his 1951 novel The Catcher in the Rye. Before its publi
            cation, Salinger published several short stories in Story magazine
          </Text>
          <Text
            style={[
              styles.rate,
              {
                color: colors.title,
                paddingTop: 18,
                fontFamily: CairoSemiBold,
              },
            ]}
          >
            Overview
          </Text>
          <Text style={[styles.rate, { color: colors.label }]}>
            The Catcher in the Rye is a novel by J. D. Salinger, partially
            published in serial form in 1945–1946 and as a novel in 1951. It was
            originally intended for adu lts but is often read by adolescents for
            its theme of angst, alienation and as a critique......
          </Text>
        </Animated.View>
        <View style={styles.btns}>
          <Pressable
            onPress={() => nav.navigate('bookPreview', { pdf: book.pdf })}
            style={[
              styles.btn,
              { backgroundColor: colors.primary, marginEnd: 12 },
            ]}
          >
            <Text style={[styles.btnText]}>Preview</Text>
          </Pressable>
          <Pressable
            onPress={() => nav.navigate('editBook')}
            style={[
              styles.btn,
              {
                backgroundColor: '#19191B',
                borderColor: isDark ? colors.primary : 'transparent',
              },
            ]}
          >
            <Text style={[styles.btnText]}>Edit</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 35,
  },
  book: {
    alignItems: 'center',
  },
  image: {
    borderRadius: 20,
    boxShadow: '0px 7px 14px rgba(6, 7, 13, 0.05)',
  },
  texts: {
    paddingTop: 16,
    alignItems: 'center',
  },
  title: {
    fontFamily: CairoSemiBold,
    fontSize: 18,
  },
  authors: {
    fontFamily: CairoMedium,
    fontSize: 16,
  },
  rate: {
    fontFamily: CairoRegular,
    fontSize: 14,
  },
  btns: {
    marginTop: 30,
    marginBottom: 26,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btn: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    paddingVertical: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  btnText: {
    fontFamily: CairoSemiBold,
    fontSize: 14,
    color: '#fff',
  },
});
