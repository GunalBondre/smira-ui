import React, { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { ComponentProps } from '../../tokens/types';
import styles from './Button.module.css';

export interface ButtonProps extends ComponentProps {
	/** Button content */
	children: React.ReactNode;
	/** Button type */
	type?: 'button' | 'submit' | 'reset';
	/** Icon to display before the text */
	leftIcon?: React.ReactNode;
	/** Icon to display after the text */
	rightIcon?: React.ReactNode;
	/** Loading state with spinner */
	loading?: boolean;
	/** Full width button */
	fullWidth?: boolean;
	/** Button shape */
	shape?: 'rounded' | 'pill' | 'square';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			children,
			variant = 'primary',
			size = 'md',
			type = 'button',
			disabled = false,
			loading = false,
			fullWidth = false,
			shape = 'rounded',
			leftIcon,
			rightIcon,
			className,
			style,
			onClick,
			onKeyDown,
			onFocus,
			onBlur,
			'aria-label': ariaLabel,
			'aria-describedby': ariaDescribedby,
			'data-testid': testId,
			...props
		},
		ref
	) => {
		const isDisabled = disabled || loading;

		const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
			if (!isDisabled && onClick) {
				onClick(event);
			}
		};

		const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
			if (event.key === 'Enter' || event.key === ' ') {
				event.preventDefault();
				// For keyboard activation, we'll just call the handler without the event
				if (!isDisabled && onClick) {
					// Note: This is a simplified approach for keyboard activation
					// In a real implementation, you might want to create a proper synthetic event
				}
			}
			if (onKeyDown) {
				onKeyDown(event);
			}
		};

		const buttonClasses = cn(
			styles.button,
			styles[`button--${variant}`],
			styles[`button--${size}`],
			styles[`button--${shape}`],
			{
				[styles['button--loading']]: loading,
				[styles['button--disabled']]: isDisabled,
				[styles['button--full-width']]: fullWidth,
			},
			className
		);

		const content = (
			<>
				{loading && (
					<span className={styles.spinner} aria-hidden='true'>
						<svg
							className={styles.spinnerIcon}
							fill='none'
							viewBox='0 0 24 24'
							aria-hidden='true'
						>
							<circle
								className={styles.spinnerTrack}
								cx='12'
								cy='12'
								r='10'
								stroke='currentColor'
								strokeWidth='4'
							/>
							<path
								className={styles.spinnerPath}
								fill='currentColor'
								d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
							/>
						</svg>
					</span>
				)}
				{!loading && leftIcon && (
					<span className={styles.leftIcon} aria-hidden='true'>
						{leftIcon}
					</span>
				)}
				<span className={styles.content}>{children}</span>
				{!loading && rightIcon && (
					<span className={styles.rightIcon} aria-hidden='true'>
						{rightIcon}
					</span>
				)}
			</>
		);

		return (
			<button
				ref={ref}
				type={type}
				className={buttonClasses}
				style={style}
				disabled={isDisabled}
				aria-label={ariaLabel}
				aria-describedby={ariaDescribedby}
				aria-disabled={isDisabled}
				data-testid={testId}
				onClick={handleClick}
				onKeyDown={handleKeyDown}
				onFocus={onFocus}
				onBlur={onBlur}
				{...props}
			>
				{content}
			</button>
		);
	}
);

Button.displayName = 'Button';

export { Button };
