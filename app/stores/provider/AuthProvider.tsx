import { jwtDecode } from 'jwt-decode';
import React, { useEffect, useState } from 'react';

import { useLoginMutation } from '@/api/login';
import { useRegisterMutation } from '@/api/register';
import { JWTDecodedOutput } from '@/api/types';
import { configureAxios } from '@/lib/axios';

import AuthContext from '@/stores/context/AuthContext';
import { parseApiError } from '@/utils/error';
import { getSecureStore, removeSecureStore, setSecureStore } from '@/utils/store';
import { showToast } from '@/utils/toast';

type Props = {
  children: React.ReactNode;
};

type StoredTokenType = {
  at: string | null;
  rt: string | null;
};

const AuthProvider = ({ children }: Props) => {
  const [storedToken, setStoredToken] = useState<StoredTokenType>({ at: null, rt: null });
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [axiosReady, setAxiosReady] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | undefined | null>();

  const loginMutation = useLoginMutation({
    onSuccess: ({ tokens }) => {
      if (tokens.accessToken) {
        saveToken(tokens);
      } else {
        // navigate({ to: '/' });
        setIsSuccess(false);
      }
    },
    onError: (error) => {
      setIsSuccess(false);
      const errorMessage = parseApiError(error, 'Failed to Signup');
      setAuthError(errorMessage);
      showToast(errorMessage, 'error');
    }
  });

  const signupMutation = useRegisterMutation({
    onSuccess: ({ tokens }) => {
      if (tokens.accessToken) {
        saveToken(tokens);
      } else {
        setIsSuccess(false);
        setAuthError('InvalidTokenError');
      }
    },
    onError: (error) => {
      console.error(error);
      setIsSuccess(false);
      const errorMessage = parseApiError(error, 'Failed to Signup');
      setAuthError(errorMessage);
      showToast(errorMessage, 'error');
    }
  });

  const getStoredToken = async () => {
    const storedAccessToken = await getSecureStore('at');
    const storedRefreshToken = await getSecureStore('rt');
    setStoredToken({
      at: storedAccessToken,
      rt: storedRefreshToken
    });
    if (storedAccessToken) {
      const user = jwtDecode(storedAccessToken);
      const exp = new Date((user.exp || 0) * 1000);
      const isValid = new Date() < exp;
      setIsSuccess(isValid);
      if (!isValid) {
        showToast('Expired token', 'error');
      }
    } else {
      setIsSuccess(false);
    }
  };

  const saveToken = ({ accessToken, refreshToken }: { accessToken: string; refreshToken: string }) => {
    setSecureStore('at', accessToken);
    setSecureStore('rt', refreshToken);
    configureAxios({
      onReady: () => setAxiosReady(true),

      // onTokenError: () => refreshMutation.mutate(),
      onRefreshError: () => {}
    });
    setIsSuccess(true);
  };

  useEffect(() => {
    getStoredToken();
  }, []);

  // const invitationMutation = useInvitationMutation({
  //   onSuccess: ({ tokens }) => {
  //     if (tokens.accessToken) {
  //       saveToken(tokens);
  //       navigate({ to: '/home' });
  //     } else {
  //       setIsSuccess(false);
  //       setAuthError('invalidTokenError');
  //     }
  //   },
  //   onError: () => {}
  // });

  // const refreshMutation = useRefreshMutation({
  //   onSuccess: ({ tokens }) => saveToken(tokens),
  //   onError: () => {
  //     removeSecureStore('at');
  //     removeSecureStore('rt');
  //     navigate(ROUTES.Home);
  //   }
  // });

  // const switchWorkspaceMutation = useSwitchWorkspaceMutation({
  //   onSuccess: ({ tokens }) => saveToken(tokens),
  //   onError: (error) => {
  //     setIsSuccess(false);
  //     setAuthError(error?.response?.data?.error.code);
  //   }
  // });

  const logout = () => {
    removeSecureStore('at');
    removeSecureStore('rt');
    setIsSuccess(false);
  };

  const user = isSuccess && storedToken.at ? jwtDecode(storedToken.at) : {};

  return (
    <AuthContext.Provider
      value={{
        isReady: axiosReady,
        user: user as JWTDecodedOutput,
        authError,
        isSuccess,
        loginMutation,
        signupMutation,
        // invitationMutation,
        // refreshMutation,
        // switchWorkspaceMutation,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
