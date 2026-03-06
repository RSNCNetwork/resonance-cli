import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// Mock config module
vi.mock('../../src/lib/config.js', () => ({
  readConfig: vi.fn().mockReturnValue({
    keyId: 'test-key',
    secret: 'test-secret',
    endpoint: 'https://test.api',
  }),
}));

import { apiRequest, get, authGet, post, patch } from '../../src/lib/client.js';

// Mock global fetch
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('client', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('get() makes a GET request', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: { name: 'test' }, meta: { tool: 'x', timestamp: '2024-01-01' } }),
    });

    const result = await get('/api/v1/network/info');

    expect(mockFetch).toHaveBeenCalledTimes(1);
    const [url, options] = mockFetch.mock.calls[0];
    expect(url).toContain('https://test.api/api/v1/network/info');
    expect(options.method).toBe('GET');
    expect(result).toEqual({ name: 'test' });
  });

  it('get() appends query params', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: [], meta: { tool: 'x', timestamp: '2024-01-01' } }),
    });

    await get('/api/v1/brands', { category: 'retail', limit: 10 });

    const [url] = mockFetch.mock.calls[0];
    expect(url).toContain('category=retail');
    expect(url).toContain('limit=10');
  });

  it('get() omits undefined query params', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: {}, meta: { tool: 'x', timestamp: '2024-01-01' } }),
    });

    await get('/api/v1/brands', { category: undefined, limit: 5 });

    const [url] = mockFetch.mock.calls[0];
    expect(url).not.toContain('category');
    expect(url).toContain('limit=5');
  });

  it('post() makes a POST request with body', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: { success: true }, meta: { tool: 'x', timestamp: '2024-01-01' } }),
    });

    const result = await post('/api/v1/events', { brandId: 'nike', eventType: 'purchase' });

    const [, options] = mockFetch.mock.calls[0];
    expect(options.method).toBe('POST');
    expect(options.body).toBe(JSON.stringify({ brandId: 'nike', eventType: 'purchase' }));
    expect(options.headers['Content-Type']).toBe('application/json');
    expect(result).toEqual({ success: true });
  });

  it('patch() makes a PATCH request', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: {}, meta: { tool: 'x', timestamp: '2024-01-01' } }),
    });

    await patch('/api/v1/brands/nike/events/evt1', { points: 200 });

    const [, options] = mockFetch.mock.calls[0];
    expect(options.method).toBe('PATCH');
    expect(options.body).toContain('"points":200');
  });

  it('authGet() includes HMAC auth headers', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: {}, meta: { tool: 'x', timestamp: '2024-01-01' } }),
    });

    await authGet('/api/v1/agent/rewards');

    const [, options] = mockFetch.mock.calls[0];
    expect(options.headers['X-RSNC-Agent-Key']).toBe('test-key');
    expect(options.headers['X-RSNC-Timestamp']).toBeDefined();
    expect(options.headers['X-RSNC-Signature']).toBeDefined();
  });

  it('throws on API error response', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 404,
      json: () => Promise.resolve({ error: { message: 'Not found', code: 'not_found', status: 404 } }),
    });

    await expect(get('/api/v1/brands/nonexistent')).rejects.toThrow('Not found');
  });

  it('throws with status code on error', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 401,
      json: () => Promise.resolve({ error: { message: 'Auth required', code: 'auth_required', status: 401 } }),
    });

    try {
      await get('/api/v1/user/portfolio');
    } catch (e) {
      expect((e as Error & { status?: number }).status).toBe(401);
    }
  });

  it('handles non-JSON error response', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 500,
      json: () => Promise.resolve({}),
    });

    await expect(get('/api/v1/network/info')).rejects.toThrow('Request failed with status 500');
  });
});
