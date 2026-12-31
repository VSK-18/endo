/** @module Extracts the extension from a URL pathname. */

/**
 * `parseExtension` returns the file extension for the given URL, or an empty
 * string if the path has no extension.
 * Exported for tests.
 *
 * @param {string} location
 * @returns {string}
 */
export const parseExtension = location => {
  // The query and fragment are not part of the pathname.
  const [path] = location.split(/[?#]/, 1);
  const lastSlash = path.lastIndexOf('/');
  if (lastSlash < 0) {
    return '';
  }
  const base = path.slice(lastSlash + 1);
  const lastDot = base.lastIndexOf('.');
  if (lastDot < 0) {
    return '';
  }
  return base.slice(lastDot + 1);
};
