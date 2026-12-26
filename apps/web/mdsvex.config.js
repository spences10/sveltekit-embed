// @ts-nocheck
import { highlight_code } from './src/lib/markdown/highlighter.ts';

/** @type {import('mdsvex').MdsvexOptions} */
export default {
	extensions: ['.md'],
	smart_punctuation: true,
	heading_ids: true,
	// Fences are turned into CodeBlock by code_blocks() before mdsvex
	highlight: false,
	// Heading anchors and external link attributes
	components: '/src/lib/markdown/elements.ts',
};

const fence = /^(```+)([^\s`]*)([^\n`]*)\n([\s\S]*?)\n?^\1[ \t]*$/gm;
const instance_script = /^<script(?![^>]*\bmodule\b)[^>]*>/m;
const code_block_import =
	"import CodeBlock from '#lib/components/code-block.svelte';";

/**
 * mdsvex's own highlighter can only return HTML, so replace fences
 * with CodeBlock, which can render a `live` example, first
 */
export function transform_code_blocks(source) {
	let found = false;
	const code = source.replace(
		fence,
		(_, _ticks, language, meta, body) => {
			found = true;
			return highlight_code(body, language, meta.trim());
		},
	);
	if (!found) return source;

	// Reuse the instance script if the file has one, scripts shown
	// inside fences don't count
	return instance_script.test(source.replace(fence, ''))
		? code.replace(
				instance_script,
				(tag) => `${tag}\n\t${code_block_import}`,
			)
		: `<script>\n\t${code_block_import}\n</script>\n\n${code}`;
}

/** @returns {import('vite').Plugin} */
export function code_blocks() {
	return {
		name: 'code-blocks',
		enforce: 'pre',
		// mdsvex transforms in the `pre` order, list this before it
		transform: {
			order: 'pre',
			handler(source, id) {
				if (!id.endsWith('.md') || !source.includes('```')) return;
				return { code: transform_code_blocks(source), map: null };
			},
		},
	};
}
