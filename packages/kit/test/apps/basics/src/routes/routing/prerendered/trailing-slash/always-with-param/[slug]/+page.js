export const trailingSlash = 'always';

export const entries = () => [{ slug: 'hello' }];

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
	return {
		slug: params.slug,
		upper: params.slug.toUpperCase()
	};
}
