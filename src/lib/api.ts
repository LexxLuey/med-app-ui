import Cookies from 'js-cookie';
import toast from 'react-hot-toast';
import { ValidationClaim } from '@/types/api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private getAuthHeaders(): Record<string, string> {
    const token = Cookies.get('access_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const headers = {
      'Content-Type': 'application/json',
      ...this.getAuthHeaders(),
      ...options.headers,
    };

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      if (response.status === 401) {
        // Handle unauthenticated requests by clearing token and redirecting
        Cookies.remove('access_token');
        toast.error('Session expired. Please log in again.');
        // Force redirect to login page
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
      }
      const errorData = await response.json().catch(() => ({ detail: 'Unknown error' }));
      throw new Error(errorData.detail || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Auth endpoints
  async login(credentials: { username: string; password: string }) {
    const response = await this.request<{ access_token: string; token_type: string }>(
      '/api/v1/auth/token',
      {
        method: 'POST',
        body: JSON.stringify(credentials),
      }
    );

    // Store token in cookie
    Cookies.set('access_token', response.access_token, { expires: 1 }); // 1 day

    return response;
  }

  async logout() {
    Cookies.remove('access_token');
  }

  // Health check
  async healthCheck() {
    return this.request<{ status: string; message: string }>('/api/v1/health');
  }

  // File upload
  async uploadClaimsFile(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${this.baseURL}/api/v1/upload/claims`, {
      method: 'POST',
      headers: {
        ...this.getAuthHeaders(),
      },
      body: formData,
    });

    if (!response.ok) {
      if (response.status === 401) {
        Cookies.remove('access_token');
        toast.error('Session expired. Please log in again.');
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
      }
      const errorData = await response.json().catch(() => ({ detail: 'Upload failed' }));
      throw new Error(errorData.detail || `HTTP ${response.status}`);
    }

    return response.json();
  }

  async uploadRulesFile(file: File, type: 'technical' | 'medical') {
    const formData = new FormData();
    formData.append('file', file);

    const endpoint = type === 'technical' ? '/api/v1/upload/rules/technical' : '/api/v1/upload/rules/medical';

    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers: {
        ...this.getAuthHeaders(),
      },
      body: formData,
    });

    if (!response.ok) {
      if (response.status === 401) {
        Cookies.remove('access_token');
        toast.error('Session expired. Please log in again.');
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
      }
      const errorData = await response.json().catch(() => ({ detail: 'Upload failed' }));
      throw new Error(errorData.detail || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Claims endpoints
  async getClaims(skip: number = 0, limit: number = 50) {
    return this.request<any[]>(`/api/v1/claims/?skip=${skip}&limit=${limit}`);
  }

  // Validation endpoints
  async startValidation() {
    return this.request<{ message: string; task_id: string; claim_ids: string[]; status: string }>('/api/v1/validation/run', {
      method: 'POST',
    });
  }

  async getValidationStatus(taskId: string) {
    return this.request<{
      task_id: string;
      task_type: string;
      status: string;
      progress: number;
      message: string;
      details: any;
    }>(`/api/v1/validation/status/${taskId}`);
  }

  async getValidationResults() {
    return this.request<{
      metrics: any[];
      sample_claims: any[];
    }>('/api/v1/validation/results');
  }

  async getValidationClaims(
    page: number = 1,
    limit: number = 50,
    errorType?: string,
    search?: string
  ) {
    const params = new URLSearchParams({
      skip: ((page - 1) * limit).toString(),
      limit: limit.toString(),
    });

    if (errorType && errorType !== 'all') {
      params.append('error_type', errorType);
    }

    if (search) {
      params.append('search', search);
    }

    return this.request<{
      claims: ValidationClaim[];
      pagination: {
        total: number;
        skip: number;
        limit: number;
        has_more: boolean;
      };
      filters: {
        available_error_types: string[];
      };
    }>(`/api/v1/validation/claims-validated?${params}`);
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
