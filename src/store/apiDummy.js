// apiDummy.js — INSTANCIA DE AXIOS
// API libre usada: DummyJSON (https://dummyjson.com) — no requiere
import axios from 'axios';

export const apiDummy = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000, // si tarda lanza un error
});
