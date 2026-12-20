import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import { booksApi } from '../features/home/redux/booksApi';
import savedReducer from '../features/books/redux/savedSlice';
import { reduxStorage } from '../storage/mmkv';

const rootReducer = combineReducers({
  [booksApi.reducerPath]: booksApi.reducer,
  bookmark: savedReducer,
});

const persistConfig = {
  key: 'root',
  storage: reduxStorage,
  whitelist: ['bookmark'],
};

export const store = configureStore({
  reducer: persistReducer(persistConfig, rootReducer),
  middleware: getDefault =>
    getDefault({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(booksApi.middleware),
});

export const persistor = persistStore(store);
