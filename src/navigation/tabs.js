import HomeScreen from '../features/home/HomeScreen';
import BooksScreen from '../features/books/BooksScreen';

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
];
