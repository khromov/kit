import { browser } from '$app/env';
import { error } from '@sveltejs/kit';

/** @type {import('./$types').LayoutLoad} */
export function load() {
	if (browser) {
		error(400, 'Layout load failed in the browser');
	}

	return {};
}
