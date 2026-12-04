/**
 * How to read the text of a response for rewriting: the two encodings that keep every byte as it was
 * (utf-8, latin1), or null for any other charset, whose body is better passed on untouched.
 */
export function textEncoding(contentType: string): 'utf8' | 'latin1' | null {
  const charset = /charset=["']?([^;"'\s]+)/i.exec(contentType)?.[1]?.toLowerCase() ?? 'utf-8';
  if (charset === 'utf-8' || charset === 'utf8') return 'utf8';
  if (charset === 'iso-8859-1' || charset === 'latin1') return 'latin1';
  return null;
}
