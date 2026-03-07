import { UseMutationResult } from '@tanstack/react-query';
import React, { useContext } from 'react';

import { ILoginBody } from '@/api/login';
import { ISignupPayload } from '@/api/register/interfaces';
import { ICommonErrorResponse, JWTDecodedOutput, OutputPublicLoginPost, OutputPublicSignupPost } from '@/api/types';

type AuthContextType = {
  isReady: boolean;
  isSuccess: boolean;
  user?: JWTDecodedOutput;
  authError?: string | null;
  logout: () => void;
  loginMutation?: UseMutationResult<OutputPublicLoginPost, ICommonErrorResponse, ILoginBody, unknown>;
  signupMutation?: UseMutationResult<OutputPublicSignupPost, ICommonErrorResponse, ISignupPayload, unknown>;
};

export const initialContext = {
  isReady: false,
  isSuccess: false,
  logout: () => {},
  loginMutation: undefined,
  signupMutation: undefined
};
const AuthContext = React.createContext<AuthContextType>(initialContext);

export const AuthProvider = AuthContext.Provider;
export const AuthConsumer = AuthContext.Consumer;
export default AuthContext;

// Hooks
export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('AuthContext must be within AuthProvider');
  }

  return context;
};
