import { ApiError } from './client';
import type { User } from '../context/AuthContext';

const API_BASE = import.meta.env.VITE_API_URL || '';

export interface RegisterPayload {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  phone?: string;
}

export async function registerUser(payload: RegisterPayload): Promise<User> {
  const response = await fetch(`${API_BASE}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const json = await response.json();

  if (!response.ok || !json.success) {
    throw new ApiError(json.message || 'Registration failed', response.status);
  }

  return json.data as User;
}
