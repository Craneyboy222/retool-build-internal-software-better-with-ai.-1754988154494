/* Object utilities */

import { cloneDeep, isEqual } from 'lodash';

/**
 * Deep clones an object to ensure no reference leakage.
 * @param obj - The object to clone.
 * @returns - A deep cloned object.
 */
export function deepClone<T>(obj: T): T {
  return cloneDeep(obj);
}

/**
 * Compares two objects for deep equality.
 * @param obj1 - The first object to compare.
 * @param obj2 - The second object to compare.
 * @returns - True if objects are deeply equal, false otherwise.
 */
export function deepEqual(obj1: any, obj2: any): boolean {
  return isEqual(obj1, obj2);
}
