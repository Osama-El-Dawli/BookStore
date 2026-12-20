// components/SaveButton.jsx
import { Pressable, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useDispatch, useSelector } from 'react-redux';
import { toggleSave } from '../redux/savedSlice';
import { useAppTheme } from '../../../theme/ThemeContext';

export default function SaveButton({ book }) {
  const { colors } = useAppTheme();
  const dispatch = useDispatch();
  const isSaved = useSelector(state =>
    state.bookmark.books.some(b => b.id === book.id),
  );

  return (
    <Pressable
      onPress={() => dispatch(toggleSave(book))}
      hitSlop={8}
      style={styles.btn}
    >
      <Icon
        name={isSaved ? 'bookmark' : 'bookmark-border'}
        size={22}
        color={colors.primary}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    position: 'absolute',
    top: 8,
    right: 8,
    padding: 4,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
});
