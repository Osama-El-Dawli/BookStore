import axios from 'axios';
import Config from 'react-native-config';

export const apiService = axios.create({
  baseURL: 'https://www.googleapis.com/books/v1',
  timeout: 15000,
  params: { key: Config.API_KEY },
});
