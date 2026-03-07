import axios, { AxiosRequestHeaders } from 'axios';

import { getSharedPreferences } from './sharedPreference';

const axiosInstance = axios.create({
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  }
});

export const configureAxios = ({
  onReady,
  onTokenError,
  onRefreshError
}: {
  onReady: () => void;
  onTokenError?: (error: Error) => void;
  onRefreshError?: () => void;
}) => {
  axiosInstance.interceptors.request.use(async (config) => {
    // add authorization here
    const accessToken = await getSharedPreferences('at');
    config.headers = config.headers || ({} as AxiosRequestHeaders);
    config.headers['Accept-Language'] = 'en';

    if (accessToken) {
      config.headers['x-auth-token'] = config.headers.Authorization ?? `Bearer ${accessToken}`;
    }

    return config;
  });

  axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error?.response?.status === 401) {
        if (error.response.config.url.includes('/refresh') && onRefreshError) {
          onRefreshError();
        } else if (onTokenError) {
          onTokenError(error);
        }
      }

      return Promise.reject(error?.response?.data);
    }
  );

  onReady();
};

export default axiosInstance;
