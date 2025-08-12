/* API types */

/**
 * Represents the base structure of an API response.
 */
export interface ApiResponse<T> {
  data: T;
  error?: ApiError;
}

/**
 * Represents an error returned from the API.
 */
export interface ApiError {
  message: string;
  code: number;
}

/**
 * Enum for HTTP methods.
 */
export enum HttpMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  DELETE = 'DELETE'
}