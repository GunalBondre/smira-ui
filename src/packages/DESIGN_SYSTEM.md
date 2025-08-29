# Smira UI Design System

## 🎯 Vision & Philosophy

Smira UI is a modern design system that addresses the pain points of existing solutions while providing a flexible, accessible, and performant foundation for building user interfaces.

### **Core Principles**

1. **Design Token Driven** - All design decisions are centralized through semantic tokens
2. **Accessibility First** - Built-in ARIA patterns and keyboard navigation
3. **Performance Optimized** - Zero runtime CSS-in-JS, tree-shakable components
4. **Framework Agnostic** - Core logic separated from React bindings
5. **Developer Experience** - TypeScript-first with excellent DX
6. **Flexible Theming** - Runtime theme switching with CSS custom properties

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

## 🎨 Design Token System

### **Color Tokens**

- **Semantic naming**: `--color-primary-500` instead of `--blue-500`
- **Multiple scales**: 50-950 for each color palette
- **Theme support**: Light, dark, and high contrast themes
- **Accessibility**: WCAG AA compliant color ratios

### **Spacing Tokens**

- **4px base unit**: Consistent spacing scale
- **Component-specific**: Tailored spacing for different contexts
- **Layout-aware**: Different scales for components vs layouts

### **Typography Tokens**

- **Font families**: Sans, mono, serif options
- **Size scale**: xs to 9xl with proper line heights
- **Weight scale**: Thin to black with semantic naming
- **Responsive**: Mobile-first typography

## 🔧 Component Architecture

### **Component Types**

1. **Primitives** - Unstyled, accessible building blocks

   - Focus on behavior and accessibility
   - Minimal styling, maximum flexibility
   - Example: `ButtonPrimitive`, `InputPrimitive`

2. **Components** - Styled, opinionated components

   - Built on top of primitives
   - Consistent design language
   - Example: `Button`, `Input`, `Card`

3. **Compositions** - Complex components
   - Built from multiple primitives/components
   - Handle complex interactions
   - Example: `Modal`, `Dropdown`, `DataTable`

### **Component API Pattern**

```typescript
interface ComponentProps {
	// Variants
	variant?: 'primary' | 'secondary' | 'ghost';
	size?: 'sm' | 'md' | 'lg';

	// States
	disabled?: boolean;
	loading?: boolean;
	error?: boolean;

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

## 🎭 Theming System

### **Theme Structure**

```typescript
interface Theme {
	name: 'light' | 'dark' | 'high-contrast';
	colors: Record<string, string>;
	spacing: Record<string, string>;
	typography: Record<string, string>;
}
```

### **Runtime Theme Switching**

```typescript
import { applyTheme } from '@smira-ui/design-system';

// Switch themes
applyTheme('dark');
applyTheme('light');
applyTheme('high-contrast');
```

### **Custom Themes**

```css
[data-theme='custom'] {
	--color-primary-500: #your-color;
	--color-background: #your-bg;
	/* ... other custom tokens */
}
```

## ♿ Accessibility Features

### **Built-in Accessibility**

- **ARIA patterns**: Proper roles, states, and properties
- **Keyboard navigation**: Full keyboard support
- **Focus management**: Visible focus indicators
- **Screen reader**: Optimized for assistive technologies
- **High contrast**: Support for high contrast themes

### **Accessibility Guidelines**

- WCAG 2.1 AA compliance
- Semantic HTML structure
- Proper heading hierarchy
- Color contrast ratios
- Touch target sizes (44px minimum)

## 📦 Bundle Strategy

### **Modular Imports**

```typescript
// Import only what you need
import { Button } from '@smira-ui/design-system/components';
import { tokens } from '@smira-ui/design-system/tokens';
import { applyTheme } from '@smira-ui/design-system/themes';
```

### **Bundle Sizes**

- **Core tokens**: ~2KB
- **Button component**: ~8KB
- **Full component library**: ~50KB
- **Complete design system**: ~80KB

## 🚀 Performance Optimizations

### **CSS Strategy**

- **CSS Modules**: Style isolation and tree-shaking
- **CSS Custom Properties**: Runtime theming without JS
- **No CSS-in-JS**: Zero runtime overhead
- **Critical CSS**: Inline critical styles

### **JavaScript Optimizations**

- **Tree-shaking**: Only import used components
- **Code splitting**: Lazy load components
- **Bundle analysis**: Regular size monitoring
- **TypeScript**: Compile-time optimizations

## 🎯 Pain Points Addressed

### **vs Radix UI**

- ✅ Built-in styling system
- ✅ Simplified theming
- ✅ Compound components for common use cases
- ✅ Design token integration
- ✅ Better developer experience

### **vs Ant Design**

- ✅ Smaller bundle size
- ✅ Framework agnostic core
- ✅ Flexible design language
- ✅ No global CSS pollution
- ✅ Better TypeScript support

### **vs Material-UI**

- ✅ No CSS-in-JS runtime
- ✅ Flexible design system
- ✅ Simplified theming
- ✅ Better tree-shaking
- ✅ Performance focused

## 🔮 Future Roadmap

### **Phase 1: Foundation** ✅

- [x] Design token system
- [x] Basic component architecture
- [x] Theme system
- [x] Button component

### **Phase 2: Core Components**

- [ ] Input components (Text, Select, Checkbox, Radio)
- [ ] Layout components (Container, Grid, Stack)
- [ ] Feedback components (Alert, Toast, Progress)
- [ ] Navigation components (Breadcrumb, Pagination)

### **Phase 3: Advanced Components**

- [ ] Data components (Table, List, Tree)
- [ ] Overlay components (Modal, Popover, Tooltip)
- [ ] Form components (Form, Field, Validation)
- [ ] Media components (Avatar, Image, Video)

### **Phase 4: Ecosystem**

- [ ] React Native support
- [ ] Vue.js bindings
- [ ] Figma plugin
- [ ] Design tokens export
- [ ] Storybook documentation

## 🛠️ Development Guidelines

### **Adding New Components**

1. Create component in `src/design-system/components/`
2. Add TypeScript interfaces
3. Implement accessibility features
4. Create CSS module with design tokens
5. Add comprehensive Storybook stories
6. Write unit tests
7. Update documentation

### **Design Token Guidelines**

1. Use semantic naming
2. Provide multiple scales
3. Consider accessibility
4. Support all themes
5. Document usage

### **Accessibility Checklist**

- [ ] Keyboard navigation
- [ ] Screen reader support
- [ ] Focus management
- [ ] ARIA attributes
- [ ] Color contrast
- [ ] Touch targets

## 📚 Resources

- [Design System Documentation](./README.md)
- [Component API Reference](./components/README.md)
- [Design Tokens Guide](./tokens/README.md)
- [Theming Guide](./themes/README.md)
- [Accessibility Guide](./accessibility/README.md)
