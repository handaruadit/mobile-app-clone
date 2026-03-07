import { useMutation } from '@tanstack/react-query';

import { ICommonErrorResponse, OutputPublicSignupPost } from '@/api/types';
import config from '@/config';
import api from '@/lib/axios';

import { ISignupPayload } from './interfaces';

export const register = async (body: ISignupPayload): Promise<OutputPublicSignupPost> => {
  const { data } = await api.post(`${config.coreApiPublic}/signup`, body);
  return data;
};

export const useRegisterMutation = ({
  onSuccess,
  onError
}: {
  onSuccess?: (data: OutputPublicSignupPost) => void;
  onError?: (error: ICommonErrorResponse) => void;
}) => {
  return useMutation<OutputPublicSignupPost, ICommonErrorResponse, ISignupPayload>({
    mutationFn: register,
    onSuccess: (data: OutputPublicSignupPost) => {
      if (onSuccess) {
        onSuccess(data);
      }
    },
    onError: (error: ICommonErrorResponse) => {
      if (onError) {
        onError(error);
      }
    }
  });
};
