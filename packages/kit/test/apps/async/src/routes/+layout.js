import { browser } from '$app/env';
import { error } from '@sveltejs/kit';

/** @type {import('./$types').LayoutLoad} */
export function load({ url }) {
	// throws only in the browser, so that SSR succeeds and the error happens
	// during hydration / client-side navigation (see #14678)
	if (browser && url.pathname === '/root-layout-error') {
		error(400, 'Root layout load failed in the browser');
	}
}
