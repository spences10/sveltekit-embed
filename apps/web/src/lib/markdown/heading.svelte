<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		level,
		id,
		children,
		...rest
	}: HTMLAttributes<HTMLHeadingElement> & {
		level: number;
		children: Snippet;
	} = $props();
</script>

<svelte:element this={`h${level}`} {id} {...rest}>
	<a href={`#${id}`}>{@render children()}</a>
</svelte:element>
