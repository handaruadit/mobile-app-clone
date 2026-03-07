export interface UseQueryConfig {
  enabled?: boolean;

  initialData?: any;
  refetchInterval?: number;
}

declare enum ErrorCodes {
  USER_NOT_AUTHORIZED = 'UserNotAuthorized',
  PASSWORD_NOT_MATCH = 'PasswordNotMatch',
  PASSWORD_NOT_VALID = 'PasswordNotValid',
  USER_NOT_FOUND = 'UserNotFound',
  USER_NOT_FOUND_IN_WORKSPACE = 'UserNotFoundInWorkspace',
  EMAIL_ALREADY_EXISTS = 'EmailAlreadyExists',
  VALIDATION_ERROR = 'ValidationError',
  DUPLICATE_KEY_ERROR = 'DuplicateKeyError'
}

type OutputError = {
  error: {
    code: ErrorCodes;
    payload?: any;
  };
};

export interface ICommonErrorResponse extends OutputError {
  response?: {
    data: OutputError;
  };
  message?: string;
}

export interface JWTDecodedOutput {
  iss?: string;
  id: string;
  email: string;
  company?: {
    id: string;
    owner: boolean;
  };
  workspace?: {
    id: string;
    owner: boolean;
  };
  permissions?: Record<string, string>[];
}

interface OutputTokens {
  accessToken: string;
  refreshToken: string;
}

export interface OutputPublicLoginPost {
  tokens: OutputTokens;
}

export interface OutputPublicSignupPost {
  tokens: OutputTokens;
}
