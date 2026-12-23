import { createMMKV } from 'react-native-mmkv';

const storage = createMMKV({ id: 'local-books' });
const KEY = 'editedBooks';

export const getEditedBooks = () => JSON.parse(storage.getString(KEY) ?? '[]');

export const addEditedBook = book => {
  const others = getEditedBooks().filter(item => item.uri !== book.uri);
  const books = [{ ...book, editedAt: Date.now() }, ...others];

  storage.set(KEY, JSON.stringify(books));
};

export const removeEditedBook = uri => {
  const books = getEditedBooks().filter(item => item.uri !== uri);
  storage.set(KEY, JSON.stringify(books));
};
