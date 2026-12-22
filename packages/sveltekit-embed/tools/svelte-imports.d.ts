// Vite+ checks TypeScript without running content mappers. Restore the
// fallback svelte-check removes from Svelte's installed declarations
// for that pass only. The Svelte checks use the real component types.
declare module '*.svelte' {
	import type { Component } from 'svelte';
	const component: Component;
	export default component;
}
