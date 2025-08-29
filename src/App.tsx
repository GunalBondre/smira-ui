import React, { useState } from 'react';
import { Button, applyTheme, getCurrentTheme } from './design-system';
import './App.css';

function App() {
	const [currentTheme, setCurrentTheme] = useState(getCurrentTheme());

	const handleThemeChange = (theme: 'light' | 'dark' | 'high-contrast') => {
		applyTheme(theme);
		setCurrentTheme(theme);
	};

	return (
		<div className='app'>
			<header className='app-header'>
				<h1>Smira UI Design System</h1>
				<p>A modern, accessible, and flexible design system</p>

				<div className='theme-controls'>
					<Button
						variant={currentTheme === 'light' ? 'primary' : 'secondary'}
						size='sm'
						onClick={() => handleThemeChange('light')}
					>
						Light
					</Button>
					<Button
						variant={currentTheme === 'dark' ? 'primary' : 'secondary'}
						size='sm'
						onClick={() => handleThemeChange('dark')}
					>
						Dark
					</Button>
					<Button
						variant={currentTheme === 'high-contrast' ? 'primary' : 'secondary'}
						size='sm'
						onClick={() => handleThemeChange('high-contrast')}
					>
						High Contrast
					</Button>
				</div>
			</header>

			<main className='app-main'>
				<section className='component-showcase'>
					<h2>Button Component Showcase</h2>

					<div className='showcase-section'>
						<h3>Variants</h3>
						<div className='button-grid'>
							<Button variant='primary'>Primary</Button>
							<Button variant='secondary'>Secondary</Button>
							<Button variant='ghost'>Ghost</Button>
							<Button variant='outline'>Outline</Button>
							<Button variant='destructive'>Destructive</Button>
						</div>
					</div>

					<div className='showcase-section'>
						<h3>Sizes</h3>
						<div className='button-grid'>
							<Button size='xs'>Extra Small</Button>
							<Button size='sm'>Small</Button>
							<Button size='md'>Medium</Button>
							<Button size='lg'>Large</Button>
							<Button size='xl'>Extra Large</Button>
						</div>
					</div>

					<div className='showcase-section'>
						<h3>Shapes</h3>
						<div className='button-grid'>
							<Button shape='rounded'>Rounded</Button>
							<Button shape='pill'>Pill</Button>
							<Button shape='square'>Square</Button>
						</div>
					</div>

					<div className='showcase-section'>
						<h3>States</h3>
						<div className='button-grid'>
							<Button>Default</Button>
							<Button loading>Loading</Button>
							<Button disabled>Disabled</Button>
						</div>
					</div>

					<div className='showcase-section'>
						<h3>With Icons</h3>
						<div className='button-grid'>
							<Button leftIcon='→'>With Left Icon</Button>
							<Button rightIcon='→'>With Right Icon</Button>
							<Button leftIcon='→' rightIcon='→'>
								Both Icons
							</Button>
						</div>
					</div>

					<div className='showcase-section'>
						<h3>Interactive Example</h3>
						<InteractiveCounter />
					</div>
				</section>
			</main>
		</div>
	);
}

// Interactive Counter Component
function InteractiveCounter() {
	const [count, setCount] = useState(0);
	const [loading, setLoading] = useState(false);

	const handleIncrement = async () => {
		setLoading(true);
		// Simulate async operation
		await new Promise((resolve) => setTimeout(resolve, 1000));
		setCount((prev) => prev + 1);
		setLoading(false);
	};

	const handleReset = () => {
		setCount(0);
	};

	return (
		<div className='interactive-demo'>
			<p>Count: {count}</p>
			<div className='button-grid'>
				<Button
					onClick={handleIncrement}
					loading={loading}
					leftIcon={loading ? undefined : '🔄'}
				>
					{loading ? 'Loading...' : 'Increment'}
				</Button>
				<Button variant='secondary' onClick={handleReset} disabled={loading}>
					Reset
				</Button>
			</div>
		</div>
	);
}

export default App;
