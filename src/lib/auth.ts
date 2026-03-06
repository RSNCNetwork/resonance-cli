/**
 * HMAC-SHA256 signing — mirrors the agent's auth/hmac.ts scheme exactly.
 *
 * String-to-sign: timestamp + "\n" + method + "\n" + path + "\n" + SHA256(body)
 * Headers: X-RSNC-Agent-Key, X-RSNC-Timestamp, X-RSNC-Signature
 */

import { createHmac, createHash } from 'node:crypto';

/**
 * Compute SHA-256 hex digest of a string.
 */
export function sha256Hex(data: string): string {
  return createHash('sha256').update(data, 'utf-8').digest('hex');
}

/**
 * Compute HMAC-SHA256 hex digest.
 */
export function hmacSha256Hex(secret: string, data: string): string {
  return createHmac('sha256', secret).update(data, 'utf-8').digest('hex');
}

/**
 * Build the string-to-sign for HMAC auth.
 */
export function buildStringToSign(
  timestamp: number,
  method: string,
  path: string,
  body: string,
): string {
  const bodyHash = sha256Hex(body);
  return `${timestamp}\n${method}\n${path}\n${bodyHash}`;
}

/**
 * Generate HMAC auth headers for a request.
 */
export function signRequest(
  keyId: string,
  secret: string,
  method: string,
  path: string,
  body: string = '',
): Record<string, string> {
  const timestamp = Math.floor(Date.now() / 1000);
  const stringToSign = buildStringToSign(timestamp, method.toUpperCase(), path, body);
  const signature = hmacSha256Hex(secret, stringToSign);

  return {
    'X-RSNC-Agent-Key': keyId,
    'X-RSNC-Timestamp': String(timestamp),
    'X-RSNC-Signature': signature,
  };
}
