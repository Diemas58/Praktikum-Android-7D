import { create } from 'axios';

const ApiManager = create({
  baseURL: 'https://reqres.in/api',
  responseType: 'json',
});

export default ApiManager;
