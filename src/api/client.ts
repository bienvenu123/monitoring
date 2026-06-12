const API_BASE = import.meta.env.VITE_API_URL || '';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export class ApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const json: ApiResponse<T> = await response.json();

  if (!response.ok || !json.success) {
    throw new ApiError(json.message || 'Request failed', response.status);
  }

  return (json.data ?? json) as T;
}

export const api = {
  getAll: <T>(endpoint: string, params?: Record<string, string>) => {
    const query = params
      ? '?' + new URLSearchParams(params).toString()
      : '';
    return request<T[]>(`${endpoint}${query}`);
  },

  getById: <T>(endpoint: string, id: string) =>
    request<T>(`${endpoint}/${id}`),

  create: <T>(endpoint: string, body: Record<string, unknown>) =>
    request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  update: <T>(endpoint: string, id: string, body: Record<string, unknown>) =>
    request<T>(`${endpoint}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    }),

  delete: (endpoint: string, id: string) =>
    request<{ message: string }>(`${endpoint}/${id}`, {
      method: 'DELETE',
    }),
};

export const checkHealth = () =>
  fetch(`${API_BASE}/health`).then((r) => r.json());
