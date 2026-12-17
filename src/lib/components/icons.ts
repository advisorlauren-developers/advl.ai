/** Stroke paths for the `Icon` component, drawn on a 24px grid. */
export const iconPaths = {
	'arrow-right': 'M4 12h16m-7-7 7 7-7 7',
	'arrow-down': 'M12 3v18m7-7-7 7-7-7',
	'arrow-up': 'M12 21V3M5 10l7-7 7 7',
	check: 'm4 12 5 5L20 6',
	'chevron-down': 'm6 9 6 6 6-6',
	menu: 'M2 8h20M2 16h20',
	close: 'M4 4l16 16M4 20 20 4',
	// Ways to lay out a list: a grid of cards, rows with a picture, and rows of text alone.
	'view-grid': 'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z',
	'view-rows': 'M3 4h7v6H3zm11 2h7M3 14h7v6H3zm11 2h7',
	'view-list': 'M4 6h3m4 0h9M4 12h3m4 0h9M4 18h3m4 0h9',
	// Themes: a sun for light and a crescent moon for dark. Both fill about as much of the box as
	// the globe beside them, so the icon-only theme switch reads as clearly as the language picker.
	sun: 'M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0M12 2.5V5m0 14v2.5M2.5 12H5m14 0h2.5M5.28 5.28l1.77 1.77m9.9 9.9 1.77 1.77M5.28 18.72l1.77-1.77m9.9-9.9 1.77-1.77',
	moon: 'M12.15 3.2A8.8 8.8 0 1 0 20.8 11.85 6.2 6.2 0 0 1 12.15 3.2Z',
	// A globe with lines of latitude and longitude, for changing language: Tabler Icons world
	// (MIT license), its paths joined into one.
	globe:
		'M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0m.6-3h16.8M3.6 15h16.8M11.5 3a17 17 0 0 0 0 18m1-18a17 17 0 0 1 0 18',
	// Brand marks in outline: Tabler Icons brand-linkedin and brand-youtube (MIT license), their
	// paths joined into one.
	linkedin:
		'M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 1 0 -4 0M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4l0 -10',
	youtube:
		'M2 8a4 4 0 0 1 4 -4h12a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-12a4 4 0 0 1 -4 -4v-8M10 9l5 3l-5 3l0 -6'
};

/**
 * Solid marks for the `Icon` component, on the same 24px grid: a filled `shape` with `areas` and
 * `lines` cut out of it, so the page shows through.
 */
export const solidIcons = {
	// Google Scholar's mark, a g in a mortarboard on a disc, drawn here from simple shapes.
	'google-scholar': {
		shape: 'M2.2 12a9.8 9.8 0 1 0 19.6 0 9.8 9.8 0 1 0-19.6 0',
		// The board of the cap.
		areas: 'M5 10 10.4 5.6h8L13 10z',
		lines: [
			// The g: its upper bowl, its lower loop, and the stroke that joins them.
			{ d: 'M13 11.2a2 2.3 0 1 0-4 0 2 2.3 0 1 0 4 0', width: 1.6 },
			{ d: 'M14.5 17.7a3.1 1.9 0 1 0-6.2 0 3.1 1.9 0 1 0 6.2 0', width: 1.6 },
			{ d: 'M9.9 13.1C8.6 14.2 9.2 15.9 10.9 15.85', width: 1.3 },
			// The tassel and its cord.
			{ d: 'M17.5 6.1v3', width: 0.85 },
			{ d: 'M17.5 9.9v2.6', width: 1.8 }
		]
	}
};

type SolidIconName = keyof typeof solidIcons;

export type IconName = keyof typeof iconPaths | SolidIconName;

export function isSolidIcon(name: IconName): name is SolidIconName {
	return Object.hasOwn(solidIcons, name);
}
