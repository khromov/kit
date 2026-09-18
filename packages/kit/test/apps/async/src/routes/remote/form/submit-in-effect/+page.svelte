<script>
	import { mark_seen } from './submit.remote.js';

	let result = $state('');

	$effect(() => {
		window.__effect_runs = (window.__effect_runs ?? 0) + 1;
		mark_seen.submit().then(() => (result = mark_seen.result ?? ''));
	});
</script>

<form {...mark_seen}>
	<input {...mark_seen.fields.id.as('hidden', 'abc')} />
</form>

<p id="result">{result}</p>
<p id="pending">{mark_seen.pending}</p>
