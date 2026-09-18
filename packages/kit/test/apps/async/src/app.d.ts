declare global {
	interface Window {
		__recomputations: number;
		__effect_runs: number;
	}
}

export {};
