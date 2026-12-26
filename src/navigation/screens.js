import TabsNav from './TabsNav';
import EditLocalBook from '../features/Edit/EditLocalBook';
import BookDetails from '../features/books/BookDetails';
import BookPreview from '../features/books/BookPreview';
import EditBook from '../features/books/EditBook';

export const screens = [
  // {
  //   name: 'edit',
  //   component: EditLocalBook,
  //   // icon: 'edit-document',
  // },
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
