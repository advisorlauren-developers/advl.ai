/**
 * The address, after the locale, of what `path` names. One step, such as "physical-ai", is a
 * page. Two steps, such as "physical-ai/edge", are a part of that page: it has no page of its
 * own and shows as a section of the first, at "physical-ai/#edge". Shared with the browser, so
 * this file holds no content.
 */
export function pageAddress(path: string): string {
	const [page, part] = path.split('/');
	return part ? `${page}/#${part}` : `${page}/`;
}

/** The id of the section that shows the part at `path`: "edge" for "physical-ai/edge". */
export function partId(path: string): string {
	return path.slice(path.indexOf('/') + 1);
}
