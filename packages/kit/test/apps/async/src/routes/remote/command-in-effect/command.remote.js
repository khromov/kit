import { command } from '$app/server';

export const mark_seen = command('unchecked', (id) => {
	return `${id} seen`;
});
