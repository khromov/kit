<script>
	import { page } from '$app/state';

	/** @type {{ data: import('./$types').PageData }} */
	let { data } = $props();
</script>

<h1 id="slug">{data.slug}</h1>
<p id="upper">{data.upper}</p>
<p id="param">{page.params.slug}</p>
<p id="pathname">{page.url.pathname}</p>
