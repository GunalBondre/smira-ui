import { clsx, type ClassValue } from 'clsx';

/**
 * Utility function to merge class names with conditional classes
 * Uses clsx for efficient class name merging
 */
export function cn(...inputs: ClassValue[]): string {
	return clsx(inputs);
}
