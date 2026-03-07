import { useMutation } from '@tanstack/react-query';

import { ICommonErrorResponse } from '@/api/types';
import { OutputPublicLoginPost } from '@/api/types';
import config from '@/config';
import api from '@/lib/axios';

export interface ILoginBody {
  email: string;
  password: string;
}
export const login = async (params: ILoginBody): Promise<OutputPublicLoginPost> => {
  const { email, password } = params;
  const { data } = await api.post(`${config.coreApiPublic}/login`, { email, password });
  return data;
};

export const useLoginMutation = ({
  onSuccess,
  onError
}: {
  onSuccess?: (data: OutputPublicLoginPost) => void;
  onError?: (error: ICommonErrorResponse) => void;
}) => {
  return useMutation<OutputPublicLoginPost, ICommonErrorResponse, ILoginBody>({
    mutationFn: login,
    onSuccess: (data: OutputPublicLoginPost) => {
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
