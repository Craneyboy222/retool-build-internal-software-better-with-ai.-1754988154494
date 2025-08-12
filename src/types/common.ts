/* Common types */

/**
 * Represents a timestamped entity.
 */
export interface Timestamped {
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Represents a unique identifiable entity.
 */
export interface Identifiable {
  id: string;
}