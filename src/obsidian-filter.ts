import {
	defineMdastPlugin,
	type MdastPluginEntry,
	type MdastVisitorContext,
} from 'satteri';
import { slug } from 'github-slugger';
import { type Link } from 'mdast';

export const obsidianFilter = obsidianFilterWithCallback((url) => url);

export type obsidianFilterCallback = (
	url: string,
	node: Readonly<Link>,
	context: MdastVisitorContext,
) => string;

export function obsidianFilterWithCallback(
	callback: obsidianFilterCallback,
): MdastPluginEntry {
	return defineMdastPlugin({
		name: 'obsidian-filter',
		link(node, context) {
			// We are assuming that a link whose URL begins with a capital letter is an Obsidian-style link.
			if (/^\p{Lu}/u.test(node.url)) {
				const newUrl = node.url
					.split('#')
					.map((frag) => slug(frag))
					.join('#');
				context.setProperty(node, 'url', callback(newUrl, node, context));
			}
		},
	});
}
