/** The slides of the design system page, in order. Each id is also its address, such as #color. */
export const slides = [
	{
		id: 'overview',
		title: 'Design system',
		summary:
			'The colors, type, shapes, icons and components the Advisor Lauren site is built from. Tokens are read from the site’s CSS and components are the real ones, so this page stays in step with the site.'
	},
	{
		id: 'color',
		title: 'Color',
		summary:
			'Raw colors, and the semantic tokens that components read, shown in the light and dark themes.'
	},
	{
		id: 'typography',
		title: 'Typography',
		summary:
			'Font families, the type scale, weights, letter spacing and the text styles built on them.'
	},
	{
		id: 'space',
		title: 'Space & shape',
		summary: 'Spacing, layout widths, control heights, corners, shadows, motion and breakpoints.'
	},
	{
		id: 'icons',
		title: 'Icons & logo',
		summary: 'Every icon in icons.ts, drawn on a 24px grid in the text color, and the logo.'
	},
	{
		id: 'controls',
		title: 'Controls',
		summary: 'Buttons, links, menus, switches and disclosures that people press.'
	},
	{
		id: 'content',
		title: 'Content',
		summary: 'Page and section headers, numbered rows, the typed heading and long-form text.'
	},
	{
		id: 'cards',
		title: 'Cards & tiles',
		summary: 'Tiles, news cards, papers and partner logos, filled with the site’s real content.'
	},
	{
		id: 'patterns',
		title: 'Patterns',
		summary:
			'Page layouts made from the tokens: the timeline, mission cycle, people, contact list and footer.'
	}
] as const;

export type SlideId = (typeof slides)[number]['id'];
