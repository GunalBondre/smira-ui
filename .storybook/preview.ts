import type { Preview } from '@storybook/react-vite';
import React from 'react';

// Import design system tokens
import '../src/packages/tokens/colors.css';
import '../src/packages/tokens/spacing.css';
import '../src/packages/tokens/typography.css';

// Import global styles
import '../src/index.css';

// Add global styles for better Storybook layout
const globalStyles = `
  .sb-show-main {
    background: var(--color-background) !important;
  }
  
  .sb-main-padded {
    padding: 40px !important;
    max-width: none !important;
    width: 100% !important;
  }
  
  .sb-story {
    width: 100% !important;
    max-width: none !important;
  }
  
  .sb-story > div {
    width: 100% !important;
    max-width: none !important;
  }
`;

// Inject global styles
if (typeof document !== 'undefined') {
	const style = document.createElement('style');
	style.textContent = globalStyles;
	document.head.appendChild(style);
}

const preview: Preview = {
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},

		a11y: {
			// 'todo' - show a11y violations in the test UI only
			// 'error' - fail CI on a11y violations
			// 'off' - skip a11y checks entirely
			test: 'todo',
		},
	},
	globalTypes: {
		theme: {
			description: 'Global theme for components',
			defaultValue: 'light',
			toolbar: {
				title: 'Theme',
				icon: 'circlehollow',
				items: ['light', 'dark'],
				dynamicTitle: true,
			},
		},
	},
	decorators: [
		(Story, context) => {
			const theme = context.globals.theme;

			React.useEffect(() => {
				document.documentElement.setAttribute('data-theme', theme);
			}, [theme]);

			return React.createElement(
				'div',
				{
					style: {
						padding: '40px',
						backgroundColor: 'var(--color-background)',
						color: 'var(--color-text-primary)',
						minHeight: '100vh',
						width: '100%',
						maxWidth: 'none',
					},
				},
				React.createElement(Story)
			);
		},
	],
};

export default preview;
