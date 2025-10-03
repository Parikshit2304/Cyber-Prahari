import bcrypt from 'bcryptjs';
import { mockUsers, mockCredentials } from './mockData';
import type { User } from '../types';

const TOKEN_KEY = 'fraud_dashboard_token';
const USER_KEY = 'fraud_dashboard_user';

export interface LoginCredentials {
  email: string;
  password: string;
  role: string;
}

export interface AuthToken {
  userId: string;
  email: string;
  role: string;
  exp: number;
}

export const login = async (credentials: LoginCredentials): Promise<{ user: User; token: string }> => {
  const userCreds = mockCredentials.find(c => c.email === credentials.email);

  if (!userCreds) {
    throw new Error('Invalid credentials');
  }

  const isValid = bcrypt.compareSync(credentials.password, userCreds.passwordHash);

  if (!isValid) {
    throw new Error('Invalid credentials');
  }

  const user = mockUsers.find(u => u.id === userCreds.userId && u.role === credentials.role);

  if (!user) {
    throw new Error('Invalid role selected');
  }

  if (!user.isActive) {
    throw new Error('Account is inactive');
  }

  const token = generateToken(user);

  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));

  return { user, token };
};

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

export const getCurrentUser = (): User | null => {
  const userStr = localStorage.getItem(USER_KEY);
  if (!userStr) return null;

  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
};

export const getToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};

export const isAuthenticated = (): boolean => {
  const token = getToken();
  if (!token) return false;

  try {
    const decoded = decodeToken(token);
    return decoded.exp > Date.now();
  } catch {
    return false;
  }
};

const generateToken = (user: User): string => {
  const payload: AuthToken = {
    userId: user.id,
    email: user.email,
    role: user.role,
    exp: Date.now() + 24 * 60 * 60 * 1000,
  };

  return btoa(JSON.stringify(payload));
};

const decodeToken = (token: string): AuthToken => {
  return JSON.parse(atob(token));
};
