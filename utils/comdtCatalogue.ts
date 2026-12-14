const COMDT_CATALOGUE_SEARCH_URL =
  "https://cataloguedoc.comdt.org/ListRecord.htm?list=table&global=on&table=3&field_all=on&what=";

/**
 * Builds the COMDT catalogue search URL for a song title.
 */
export const getComdtCatalogueSearchUrl = (title?: string): string =>
  `${COMDT_CATALOGUE_SEARCH_URL}${encodeURIComponent((title ?? "").trim())}`;

/**
 * Expected format of a COMDT audio file URL, e.g.
 * https://cataloguedoc.comdt.org/COMDT/197643591582/546_12.mp3
 */
export const regexComdtAudioUrl =
  /^https:\/\/cataloguedoc\.comdt\.org\/COMDT\/\d+\/\d+_\d+\.mp3$/i;

/**
 * Archive.org link: a direct file (https://archive.org/download/<id>/<file>.mp3)
 * or an item page (https://archive.org/details/<id>).
 */
export const regexArchiveOrgAudioUrl =
  /^https:\/\/(?:www\.)?archive\.org\/(?:download|details|embed)\/[^\s/?#]+(?:\/[^\s]*)?$/i;

/**
 * An audio link is either a COMDT catalogue file or an Archive.org link.
 */
export const isComdtOrArchiveAudioUrl = (url: string): boolean =>
  regexComdtAudioUrl.test(url) || regexArchiveOrgAudioUrl.test(url);

/**
 * Builds the Archive.org search URL for a song title, restricted to audio
 * items that have an MP3 file.
 */
export const getArchiveOrgSearchUrl = (title?: string): string =>
  `https://archive.org/search?query=${encodeURIComponent(
    `${(title ?? "").trim()} AND mediatype:audio AND format:MP3`,
  )}`;

/**
 * Archive.org redirects /download/<id>/<file> to one of its storage servers
 * (https://dn721903.ca.archive.org/0/items/<id>/<file>). That server address
 * is temporary: when pasted, rewrite it to the stable /download/ form.
 * Any other value is returned unchanged.
 */
export const normalizeArchiveOrgUrl = (url: string): string => {
  const match = url
    .trim()
    .match(/^https:\/\/[a-z0-9.-]+\.archive\.org\/\d+\/items\/([^/\s?#]+)\/(\S+)$/i);
  return match ? `https://archive.org/download/${match[1]}/${match[2]}` : url;
};
