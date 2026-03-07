import * as SecureStore from 'expo-secure-store';

export const setSecureStore = async (key: string, payload: string) => {
  return SecureStore.setItemAsync(key, payload);
};

export const getSecureStore = async (key: string): Promise<string | null> => {
  return await SecureStore.getItemAsync(key);
};

export const removeSecureStore = async (key: string) => {
  return SecureStore.deleteItemAsync(key);
};
