import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

// 0 to 1, scattered but the same on the server and in the browser
export const noise = (i: number) => Math.abs((Math.sin(i * 127.1 + 1) * 43758.5) % 1);
