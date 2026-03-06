/**
 * HTTP client — makes authenticated requests to the Resonance REST API.
 */

import { readConfig } from './config.js';
import { signRequest } from './auth.js';
import { DEFAULT_ENDPOINT } from '../types.js';
import type { APIResponse, APIError } from '../types.js';

export interface RequestOptions {
  method?: string;
  path: string;
  query?: Record<string, string | number | undefined>;
  body?: unknown;
  auth?: boolean;
}

/**
 * Make an authenticated (or unauthenticated) request to the REST API.
 */
export async function apiRequest<T = unknown>(options: RequestOptions): Promise<T> {
  const config = readConfig();
  const endpoint = config.endpoint || DEFAULT_ENDPOINT;
  const method = (options.method || 'GET').toUpperCase();

  // Build URL with query params
  const url = new URL(options.path, endpoint);
  if (options.query) {
    for (const [key, value] of Object.entries(options.query)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
  }

  // Build body
  const body = options.body ? JSON.stringify(options.body) : '';

  // Build headers
  const headers: Record<string, string> = {
    'Accept': 'application/json',
  };

  if (body) {
    headers['Content-Type'] = 'application/json';
  }

  // Sign request if auth is needed and credentials exist
  if (options.auth !== false && config.keyId && config.secret) {
    const authHeaders = signRequest(
      config.keyId,
      config.secret,
      method,
      url.pathname,
      body,
    );
    Object.assign(headers, authHeaders);
  }

  const response = await fetch(url.toString(), {
    method,
    headers,
    body: body || undefined,
  });

  const json = await response.json() as APIResponse<T> | APIError;

  if (!response.ok || 'error' in json) {
    const err = json as APIError;
    const message = err.error?.message || `Request failed with status ${response.status}`;
    const error = new Error(message) as Error & { code?: string; status?: number };
    error.code = err.error?.code;
    error.status = err.error?.status || response.status;
    throw error;
  }

  return (json as APIResponse<T>).data;
}

/**
 * Shorthand for GET requests.
 */
export async function get<T = unknown>(
  path: string,
  query?: Record<string, string | number | undefined>,
): Promise<T> {
  return apiRequest<T>({ method: 'GET', path, query });
}

/**
 * Shorthand for authenticated GET requests.
 */
export async function authGet<T = unknown>(
  path: string,
  query?: Record<string, string | number | undefined>,
): Promise<T> {
  return apiRequest<T>({ method: 'GET', path, query, auth: true });
}

/**
 * Shorthand for POST requests.
 */
export async function post<T = unknown>(
  path: string,
  body?: unknown,
): Promise<T> {
  return apiRequest<T>({ method: 'POST', path, body, auth: true });
}

/**
 * Shorthand for PATCH requests.
 */
export async function patch<T = unknown>(
  path: string,
  body?: unknown,
): Promise<T> {
  return apiRequest<T>({ method: 'PATCH', path, body, auth: true });
}
