import { create } from 'axios';

const ApiLocal = create({
  // Ganti dengan alamat IP komputer yang menjalankan API (jangan localhost untuk HP fisik).
  // Versi Laravel: http://172.20.10.9:8000/api
  baseURL: 'http://172.20.10.9/api_prodi/api',
  responseType: 'json',
});

export default ApiLocal;
