<script>
	let { show, query } = $props();
</script>

{#if show}
	<p>{await query}</p>
{/if}
