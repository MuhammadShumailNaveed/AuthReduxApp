import axios from 'axios';
import {BASE_URL} from '../constants/api';

const publicAxios = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default publicAxios;