<script>
	import { mark_seen } from '../command.remote.js';

	const { params } = $props();

	let result = $state('');

	$effect(() => {
		window.__effect_runs = (window.__effect_runs ?? 0) + 1;
		mark_seen(params.id).then((r) => (result = r));
	});
</script>

<p id="result">{result}</p>
<p id="pending">{mark_seen.pending}</p>
