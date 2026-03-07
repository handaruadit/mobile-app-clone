import { ICommonErrorResponse } from '@/api/types';

export const parseApiError = (error: ICommonErrorResponse, defaultMessage?: string): string => {
  return error.response?.data?.error?.code || error?.error?.code || error?.message || defaultMessage || 'Something went wrong';
};
