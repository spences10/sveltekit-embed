<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	let { href, children, ...rest }: HTMLAnchorAttributes = $props();

	const external = $derived(/^(https?:)?\/\//.test(href ?? ''));
</script>

<a
	{href}
	{...rest}
	target={external ? '_blank' : undefined}
	rel={external ? 'noopener noreferrer' : undefined}
>
	{@render children?.()}
</a>
