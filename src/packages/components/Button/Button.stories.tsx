import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Button } from './Button';

const meta = {
	title: 'Design System/Button',
	component: Button,
	parameters: {
		layout: 'padded',
		docs: {
			description: {
				component: `
A versatile button component with multiple variants, sizes, and states.

## Features
- **Multiple Variants**: Primary, secondary, ghost, outline, destructive
- **Size Options**: xs, sm, md, lg, xl
- **Shape Options**: Rounded, pill, square
- **States**: Loading, disabled, error
- **Accessibility**: Full keyboard navigation and ARIA support
- **Icons**: Support for left and right icons
- **Theming**: Dark mode and high contrast support
        `,
			},
		},
	},
	tags: ['autodocs'],
	argTypes: {
		variant: {
			control: 'select',
			options: ['primary', 'secondary', 'ghost', 'outline', 'destructive'],
			description: 'The visual style variant of the button',
		},
		size: {
			control: 'select',
			options: ['xs', 'sm', 'md', 'lg', 'xl'],
			description: 'The size of the button',
		},
		shape: {
			control: 'select',
			options: ['rounded', 'pill', 'square'],
			description: 'The border radius shape of the button',
		},
		disabled: {
			control: 'boolean',
			description: 'Whether the button is disabled',
		},
		loading: {
			control: 'boolean',
			description: 'Whether the button is in a loading state',
		},
		fullWidth: {
			control: 'boolean',
			description: 'Whether the button should take full width',
		},
		children: {
			control: 'text',
			description: 'The content inside the button',
		},
		onClick: {
			action: 'clicked',
			description: 'Called when the button is clicked',
		},
	},
	args: {
		onClick: fn(),
		children: 'Button',
	},
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic Variants
export const Primary: Story = {
	args: {
		variant: 'primary',
		children: 'Primary Button',
	},
};

export const Secondary: Story = {
	args: {
		variant: 'secondary',
		children: 'Secondary Button',
	},
};

export const Ghost: Story = {
	args: {
		variant: 'ghost',
		children: 'Ghost Button',
	},
};

export const Outline: Story = {
	args: {
		variant: 'outline',
		children: 'Outline Button',
	},
};

export const Destructive: Story = {
	args: {
		variant: 'destructive',
		children: 'Delete',
	},
};

// Size Variants
export const Sizes: Story = {
	render: () => (
		<div
			style={{
				display: 'flex',
				gap: '16px',
				alignItems: 'center',
				flexWrap: 'wrap',
				minWidth: '600px',
			}}
		>
			<Button size='xs'>Extra Small</Button>
			<Button size='sm'>Small</Button>
			<Button size='md'>Medium</Button>
			<Button size='lg'>Large</Button>
			<Button size='xl'>Extra Large</Button>
		</div>
	),
	parameters: {
		layout: 'padded',
		docs: {
			description: {
				story:
					'Buttons come in five different sizes to accommodate various use cases.',
			},
		},
	},
};

// Shape Variants
export const Shapes: Story = {
	render: () => (
		<div
			style={{
				display: 'flex',
				gap: '16px',
				alignItems: 'center',
				minWidth: '400px',
			}}
		>
			<Button shape='rounded'>Rounded</Button>
			<Button shape='pill'>Pill</Button>
			<Button shape='square'>Square</Button>
		</div>
	),
	parameters: {
		layout: 'padded',
		docs: {
			description: {
				story: 'Different border radius options for various design needs.',
			},
		},
	},
};

// States
export const States: Story = {
	render: () => (
		<div
			style={{
				display: 'flex',
				gap: '16px',
				alignItems: 'center',
				minWidth: '400px',
			}}
		>
			<Button>Default</Button>
			<Button loading>Loading</Button>
			<Button disabled>Disabled</Button>
		</div>
	),
	parameters: {
		layout: 'padded',
		docs: {
			description: {
				story: 'Different states a button can be in.',
			},
		},
	},
};

// With Icons
export const WithIcons: Story = {
	render: () => (
		<div
			style={{
				display: 'flex',
				gap: '16px',
				alignItems: 'center',
				flexWrap: 'wrap',
				minWidth: '500px',
			}}
		>
			<Button leftIcon='→'>With Left Icon</Button>
			<Button rightIcon='→'>With Right Icon</Button>
			<Button leftIcon='→' rightIcon='→'>
				Both Icons
			</Button>
		</div>
	),
	parameters: {
		layout: 'padded',
		docs: {
			description: {
				story: 'Buttons can include icons for better visual communication.',
			},
		},
	},
};

// Full Width
export const FullWidth: Story = {
	render: () => (
		<div style={{ width: '100%', maxWidth: '600px' }}>
			<Button fullWidth>Full Width Button</Button>
		</div>
	),
	parameters: {
		layout: 'padded',
		docs: {
			description: {
				story: 'Buttons can expand to fill their container width.',
			},
		},
	},
};

// Interactive Examples
export const Interactive: Story = {
	render: () => {
		const [count, setCount] = React.useState(0);
		const [loading, setLoading] = React.useState(false);

		const handleClick = async () => {
			setLoading(true);
			// Simulate async operation
			await new Promise((resolve) => setTimeout(resolve, 2000));
			setCount((prev) => prev + 1);
			setLoading(false);
		};

		return (
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					gap: '16px',
					alignItems: 'center',
					minWidth: '400px',
				}}
			>
				<p>Count: {count}</p>
				<Button
					onClick={handleClick}
					loading={loading}
					leftIcon={loading ? undefined : '🔄'}
				>
					{loading ? 'Loading...' : 'Increment Count'}
				</Button>
			</div>
		);
	},
	parameters: {
		layout: 'padded',
		docs: {
			description: {
				story:
					'Interactive example showing loading state and state management.',
			},
		},
	},
};

// Accessibility Demo
export const Accessibility: Story = {
	render: () => (
		<div
			style={{
				display: 'flex',
				gap: '16px',
				alignItems: 'center',
				flexWrap: 'wrap',
				minWidth: '500px',
			}}
		>
			<Button aria-label='Save document'>💾</Button>
			<Button aria-describedby='save-description'>Save</Button>
			<div id='save-description' style={{ fontSize: '12px', color: '#666' }}>
				Saves the current document to your computer
			</div>
		</div>
	),
	parameters: {
		layout: 'padded',
		docs: {
			description: {
				story:
					'Demonstrates proper accessibility attributes for screen readers.',
			},
		},
	},
};

// Theme Demo
export const ThemeDemo: Story = {
	render: () => {
		const [theme, setTheme] = React.useState<'light' | 'dark'>('light');

		const toggleTheme = () => {
			setTheme(theme === 'light' ? 'dark' : 'light');
			document.documentElement.setAttribute(
				'data-theme',
				theme === 'light' ? 'dark' : 'light'
			);
		};

		return (
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					gap: '16px',
					minWidth: '600px',
				}}
			>
				<Button onClick={toggleTheme}>
					Switch to {theme === 'light' ? 'Dark' : 'Light'} Theme
				</Button>
				<div
					style={{
						display: 'flex',
						gap: '16px',
						alignItems: 'center',
						flexWrap: 'wrap',
					}}
				>
					<Button variant='primary'>Primary</Button>
					<Button variant='secondary'>Secondary</Button>
					<Button variant='ghost'>Ghost</Button>
					<Button variant='outline'>Outline</Button>
					<Button variant='destructive'>Destructive</Button>
				</div>
			</div>
		);
	},
	parameters: {
		layout: 'padded',
		docs: {
			description: {
				story:
					'Demonstrates theme switching and how buttons look in different themes.',
			},
		},
	},
};
