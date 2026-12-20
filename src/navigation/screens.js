import TabsNav from './TabsNav';
import BookDetails from '../features/books/BookDetails';
import BookPreview from '../features/books/BookPreview';
import EditBook from '../features/books/EditBook';

export const screens = [
  {
    name: 'main',
    component: TabsNav,
  },
  {
    name: 'bookDetails',
    component: BookDetails,
  },
  {
    name: 'bookPreview',
    component: BookPreview,
  },
  {
    name: 'editBook',
    component: EditBook,
  },
];
