// Smira UI Design System
// Main entry point for the design system

// Design Tokens (Foundation)
export * from './tokens';

// Components
export * from './components';

// Utilities
export { cn } from './utils/cn';

// Theme Management
export { applyTheme, getCurrentTheme } from './tokens';

// Types
export type {
	ComponentProps,
	ComponentSize,
	ComponentVariant,
	Theme,
} from './tokens/types';
