// import axios from 'axios';

// export const api = axios.create({
//   baseURL: 'http://10.0.2.2:8000/api', // Android emulator
// });
import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});
