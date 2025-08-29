# Smira UI Design System

A modern, accessible, and flexible design system that addresses common pain points in existing solutions.

## 🎯 Design Philosophy

### **Core Principles:**

1. **Zero Runtime CSS-in-JS** - CSS Modules + CSS Custom Properties for performance
2. **Composable Architecture** - Mix of primitive and compound components
3. **Design Token Driven** - Centralized design decisions
4. **Accessibility First** - Built-in ARIA patterns and keyboard navigation
5. **Tree-shakable** - Only import what you use
6. **Framework Agnostic** - Core logic separated from React bindings

## 🏗️ Architecture Overview

```
src/design-system/
├── tokens/           # Design tokens (colors, spacing, typography)
├── primitives/       # Low-level building blocks
├── components/       # High-level compound components
├── hooks/           # Shared logic and state management
├── utils/           # Utility functions
└── themes/          # Theme configurations
```

## 🚀 Key Features

### **1. Design Token System**

- CSS Custom Properties for runtime theming
- TypeScript definitions for compile-time safety
- Semantic naming (e.g., `--color-primary-500` not `--blue-500`)

### **2. Component Architecture**

- **Primitives**: Unstyled, accessible building blocks
- **Components**: Styled, opinionated components
- **Compositions**: Complex components built from primitives

### **3. Theming System**

- Multiple theme support (light, dark, high contrast)
- Runtime theme switching
- Custom theme creation

### **4. Accessibility**

- ARIA patterns built-in
- Keyboard navigation support
- Focus management
- Screen reader optimization

### **5. Performance**

- CSS Modules for style isolation
- Tree-shakable imports
- Lazy loading support
- Minimal runtime overhead

## 🎨 Design Token Structure

```typescript
// Semantic color tokens
--color - primary - 50; // Lightest
--color - primary - 100;
--color - primary - 500; // Base
--color - primary - 900; // Darkest

// Spacing scale (4px base)
--space - 1; // 4px
--space - 2; // 8px
--space - 3; // 12px
--space - 4; // 16px

// Typography scale
--font - size - xs; // 12px
--font - size - sm; // 14px
--font - size - base; // 16px
--font - size - lg; // 18px
```

## 🔧 Component API Design

### **Consistent Props Pattern:**

```typescript
interface ComponentProps {
	// Variants
	variant?: 'primary' | 'secondary' | 'ghost';
	size?: 'sm' | 'md' | 'lg';

	// States
	disabled?: boolean;
	loading?: boolean;

	// Accessibility
	'aria-label'?: string;
	'aria-describedby'?: string;

	// Styling
	className?: string;
	style?: React.CSSProperties;

	// Events
	onClick?: (event: React.MouseEvent) => void;
	onKeyDown?: (event: React.KeyboardEvent) => void;
}
```

## 📦 Bundle Strategy

- **Core**: Essential tokens and utilities (~5KB)
- **Primitives**: Basic building blocks (~15KB)
- **Components**: Full component library (~50KB)
- **Themes**: Theme configurations (~10KB)

## 🎯 Pain Points Addressed

### **vs Radix UI:**

- ✅ Built-in styling system
- ✅ Simplified theming
- ✅ Compound components for common use cases
- ✅ Design token integration

### **vs Ant Design:**

- ✅ Smaller bundle size
- ✅ Framework agnostic core
- ✅ Flexible design language
- ✅ No global CSS pollution

### **vs Material-UI:**

- ✅ No CSS-in-JS runtime
- ✅ Flexible design system
- ✅ Simplified theming
- ✅ Better tree-shaking
