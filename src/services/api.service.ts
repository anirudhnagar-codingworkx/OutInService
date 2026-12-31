import axios from 'axios';
import { store } from '@ui/store/store';
import { navigate } from '@utils/functions';
import Config from 'react-native-config';
import { getUniqueId } from 'react-native-device-info';

export const BASE_URL = Config.BASE_URL;
export const FIREBASE_GOOGLE_SIGNIN_CLIENT_ID = Config.FIREBASE_GOOGLE_SIGNIN_CLIENT_ID;
export const SCANDIT_API_KEY = Config.SCANDIT_API_KEY;
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  // baseURL: "https://rxt39cmk-3002.inc1.devtunnels.ms/api/v1", //local
  // baseURL:"https://guava-apis-prod-934140575807.us-central1.run.app/api/v1",
  // baseURL:"https://jp23ldz6-3001.inc1.devtunnels.ms/api/v1",
  headers: {
    Accept: 'application/json',
  },
});

axiosInstance.interceptors.request.use(config => {

  return config;
});

axiosInstance.interceptors.response.use(
  
);


export const ApiService = {
  async get(url: string, params?: any) {
    return await axiosInstance.get(url, { params });
  },

  async post(url: string, data: any, params?: any) {
    return await axiosInstance.post(url, data, { params });
  },

  async put(url: string, data: any, params?: any) {
    return await axiosInstance.put(url, data, { params });
  },

  async patch(url: string, data: any, params?: any) {
    return await axiosInstance.patch(url, data, { params });
  },

  async delete(url: string, params?: any) {
    return await axiosInstance.delete(url, { params });
  },
};