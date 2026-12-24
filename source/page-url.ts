/**
 * The http(s) address of the page a tab shows, if it has one. Reader View tabs
 * are at about:reader?url=<page>: the address is the one of the original page.
 */
export function pageUrl(tabUrl: string | undefined): string | undefined {
	if (!tabUrl) {
		return undefined;
	}

	const url = /^about:reader\?/i.test(tabUrl) ? new URL(tabUrl).searchParams.get('url') ?? '' : tabUrl;
	return /^https?:/i.test(url) ? url : undefined;
}
