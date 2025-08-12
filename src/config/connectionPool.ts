/* Connection pool configuration */
export const CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections
  min: 4, // Minimum number of connections
  idleTimeoutMillis: 30000, // Time before an idle connection is closed
  connectionTimeoutMillis: 5000, // Time to wait for a connection to be established
  errorHandling: {
    retryOnFailure: true,
    maxRetries: 5
  }
};