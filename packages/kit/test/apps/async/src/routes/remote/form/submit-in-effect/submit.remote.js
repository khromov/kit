import { form } from '$app/server';
import * as v from 'valibot';

export const mark_seen = form(v.object({ id: v.string() }), ({ id }) => {
	return `${id} seen`;
});
