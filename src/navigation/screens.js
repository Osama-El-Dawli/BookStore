import TabsNav from './TabsNav';
import BookDetails from '../features/books/BookDetails';
import BookPreview from '../features/books/BookPreview';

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
];
