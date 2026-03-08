/**
 * Shared types for the Resonance CLI.
 */

/** REST API success response shape */
export interface APIResponse<T = unknown> {
  data: T;
  meta: { tool: string; timestamp: string };
}

/** REST API error response shape */
export interface APIError {
  error: { message: string; code: string; status: number };
  meta?: { tool: string; timestamp: string };
}

/** CLI config stored in ~/.rsnc/config.json */
export interface CLIConfig {
  keyId?: string;
  secret?: string;
  endpoint?: string;
  activeBrandId?: string;
}

/** Default API endpoint */
export const DEFAULT_ENDPOINT = 'https://agent.rsnc.network';
