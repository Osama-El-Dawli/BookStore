import ReactNativeBlobUtil from 'react-native-blob-util';
import { storage } from './mmkv';

const KEY = 'edited-book';
export const ORIGINAL = 'bundle-assets://book.pdf';

const dir = () => ReactNativeBlobUtil.fs.dirs.DocumentDir;

export function getBookUri() {
  const name = storage.getString(KEY);
  return name ? `file://${dir()}/${name}` : ORIGINAL;
}

export function saveBookUri(uri) {
  const oldName = storage.getString(KEY);
  const newName = uri.split('/').pop();
  if (oldName === newName) return;

  storage.set(KEY, newName);

  if (oldName) {
    ReactNativeBlobUtil.fs
      .unlink(`${dir()}/${oldName}`)
      .catch(e => console.log('delete error:', e));
  }
}

export function resetBook() {
  storage.remove(KEY);
}
