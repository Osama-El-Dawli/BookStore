import HomeScreen from '../features/home/HomeScreen';
import BooksScreen from '../features/books/BooksScreen';
import BookMarkScreen from '../features/books/BookMarkScreen';

export const tabs = [
  {
    name: 'home',
    component: HomeScreen,
    icon: 'home',
  },
  {
    name: 'books',
    component: BooksScreen,
    icon: 'menu-book',
  },
  {
    name: 'bookmark',
    component: BookMarkScreen,
    icon: 'bookmark',
  },
];
