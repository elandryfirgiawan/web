import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
	return twMerge(clsx(inputs));
}

// Prefix a public/ asset path with Vite's base so it resolves under subfolder deploys (e.g. XAMPP htdocs/portfolio).
export function asset(path) {
	return import.meta.env.BASE_URL + path.replace(/^\//, '');
}
