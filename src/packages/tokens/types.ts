// Design Token Types
export type ColorScale =
	| '50'
	| '100'
	| '200'
	| '300'
	| '400'
	| '500'
	| '600'
	| '700'
	| '800'
	| '900'
	| '950';
export type ColorPalette =
	| 'primary'
	| 'neutral'
	| 'success'
	| 'warning'
	| 'error';

export type SpacingScale =
	| '0'
	| '1'
	| '2'
	| '3'
	| '4'
	| '5'
	| '6'
	| '8'
	| '10'
	| '12'
	| '16'
	| '20'
	| '24'
	| '32'
	| '40'
	| '48'
	| '56'
	| '64';

export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ComponentVariant =
	| 'primary'
	| 'secondary'
	| 'ghost'
	| 'outline'
	| 'destructive';

export type FontSize =
	| 'xs'
	| 'sm'
	| 'base'
	| 'lg'
	| 'xl'
	| '2xl'
	| '3xl'
	| '4xl'
	| '5xl'
	| '6xl'
	| '7xl'
	| '8xl'
	| '9xl';

export type FontWeight =
	| 'thin'
	| 'extralight'
	| 'light'
	| 'normal'
	| 'medium'
	| 'semibold'
	| 'bold'
	| 'extrabold'
	| 'black';

export type BorderRadius =
	| 'none'
	| 'sm'
	| 'md'
	| 'lg'
	| 'xl'
	| '2xl'
	| '3xl'
	| 'full';

export type Theme = 'light' | 'dark' | 'high-contrast';

// Color Token Functions
export const getColorToken = (
	palette: ColorPalette,
	scale: ColorScale
): string => {
	return `var(--color-${palette}-${scale})`;
};

export const getSemanticColor = (semantic: string): string => {
	return `var(--color-${semantic})`;
};

// Spacing Token Functions
export const getSpacingToken = (scale: SpacingScale): string => {
	return `var(--space-${scale})`;
};

export const getComponentSpacing = (size: ComponentSize): string => {
	return `var(--space-component-${size})`;
};

// Typography Token Functions
export const getFontSizeToken = (size: FontSize): string => {
	return `var(--font-size-${size})`;
};

export const getFontWeightToken = (weight: FontWeight): string => {
	return `var(--font-weight-${weight})`;
};

export const getBorderRadiusToken = (radius: BorderRadius): string => {
	return `var(--radius-${radius})`;
};

// Theme Management
export interface ThemeConfig {
	name: Theme;
	colors: Record<string, string>;
	spacing: Record<string, string>;
	typography: Record<string, string>;
}

export const applyTheme = (theme: Theme): void => {
	document.documentElement.setAttribute('data-theme', theme);
};

export const getCurrentTheme = (): Theme => {
	return (
		(document.documentElement.getAttribute('data-theme') as Theme) || 'light'
	);
};

// Utility Types for Components
export interface BaseComponentProps {
	className?: string;
	style?: React.CSSProperties;
	'aria-label'?: string;
	'aria-describedby'?: string;
	'aria-labelledby'?: string;
	'aria-hidden'?: boolean;
	'aria-disabled'?: boolean;
	'data-testid'?: string;
}

export interface VariantProps {
	variant?: ComponentVariant;
	size?: ComponentSize;
}

export interface StateProps {
	disabled?: boolean;
	loading?: boolean;
	error?: boolean;
}

export interface InteractionProps {
	onClick?: (event: React.MouseEvent) => void;
	onKeyDown?: (event: React.KeyboardEvent) => void;
	onFocus?: (event: React.FocusEvent) => void;
	onBlur?: (event: React.FocusEvent) => void;
}

// Combined Component Props
export type ComponentProps = BaseComponentProps &
	VariantProps &
	StateProps &
	InteractionProps;

// CSS Custom Properties Helper
export const createCSSVariables = (tokens: Record<string, string>): string => {
	return Object.entries(tokens)
		.map(([key, value]) => `--${key}: ${value};`)
		.join('\n');
};
