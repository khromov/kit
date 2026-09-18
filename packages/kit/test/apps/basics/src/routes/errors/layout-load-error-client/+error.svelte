<script>
	import { page } from '$app/state';
</script>

<h1>{page.status}</h1>

<p id="nested-message">Nested error boundary: {page.error?.message}</p>
