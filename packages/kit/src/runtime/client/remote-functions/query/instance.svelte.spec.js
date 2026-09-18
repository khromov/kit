import { describe, expect, test, vi } from 'vitest';
import { flushSync, fork, mount, tick, unmount } from 'svelte';

// Mock `client.js` because the real one pulls in the SvelteKit
// router/hydration machinery and resolves `$app/paths` to a server-side
// virtual module that only exists during a real SvelteKit build.
vi.mock(new URL('../../client.js', import.meta.url).pathname, () => ({
	query_map: new Map(),
	query_responses: {},
	live_query_map: new Map(),
	_goto: () => {},
	handle_error: (/** @type {any} */ error) =>
		Promise.resolve({ message: error?.message ?? String(error), status: 500 })
}));

const { Query } = await import('./instance.svelte.js');
const { default: Await } = await import('./fixtures/Await.svelte');

describe('Query', () => {
	test('a request started inside a fork is reused outside of it', async () => {
		const fn = vi.fn(() => Promise.resolve('value'));
		const query = new Query('q', fn);

		let show = $state(false);

		const target = document.createElement('div');
		const component = mount(Await, {
			target,
			props: {
				get show() {
					return show;
				},
				query
			}
		});

		flushSync();
		expect(fn).not.toHaveBeenCalled();

		// evaluates `{await query}` inside the fork, like a preloaded page does
		const f = fork(() => {
			show = true;
		});

		// let the deferred `start()` from the `then` getter run outside the fork
		await tick();
		await tick();

		expect(fn).toHaveBeenCalledTimes(1);

		f.discard();
		await unmount(component);
	});
});
