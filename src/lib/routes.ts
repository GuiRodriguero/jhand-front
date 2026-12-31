import { SESSION_TYPE_PARAM, type SessionType } from './sessionType';

export const LOGIN_PATH = '/login';

export const REGISTER_PATH = '/register';

export const SETTINGS_PATH = '/settings';

export function sessionHandsPath(type: SessionType, sessionExternalId: string) {
  return `/hand-result?${new URLSearchParams({ [SESSION_TYPE_PARAM]: type, sessionExternalId }).toString()}`;
}

export function sessionsPath(type: SessionType) {
  return `/sessions?${new URLSearchParams({ [SESSION_TYPE_PARAM]: type }).toString()}`;
}

export function sessionDetailPath(sessionId: string) {
  return `/sessions/${encodeURIComponent(sessionId)}`;
}

export function handReplayPath(handId: string) {
  return `/hand-result/${encodeURIComponent(handId)}`;
}
