import { AxiosError, type AxiosResponse } from 'axios';
import { describe, expect, it } from 'vitest';
import { loginErrorKey, redirectPathFromState } from './loginUtils';

describe('redirectPathFromState', () => {
  it('returns to the page that required the login', () => {
    expect(redirectPathFromState({ from: '/sessions?type=TOURNAMENT' })).toBe('/sessions?type=TOURNAMENT');
  });

  it('goes to the home page when the login was opened directly', () => {
    expect(redirectPathFromState(null)).toBe('/');
  });
});

describe('loginErrorKey', () => {
  it('reports invalid credentials on 401', () => {
    const error = new AxiosError('Unauthorized', undefined, undefined, undefined, { status: 401 } as AxiosResponse);

    expect(loginErrorKey(error)).toBe('auth.login.invalidCredentials');
  });

  it('does not blame the credentials for any other failure', () => {
    expect(loginErrorKey(new AxiosError('Network Error'))).toBe('auth.login.unexpectedError');
  });
});
