/**
 * Disables `website/loaders/secretString.ts` from deco-cx/apps.
 *
 * That loader returns a secret's plain-text value to whoever calls it, and
 * any visitor can call loaders through /live/invoke. So every environment
 * variable and encrypted secret of this site could be read from the
 * internet. deco-cx/apps deleted the loader in 0.146.0.
 *
 * deno.json maps the loader's URL, in the apps version pinned there, to this
 * file. Delete both when apps is upgraded to 0.146.0 or later. If apps moves
 * to another version below 0.146.0, update that deno.json key to the new
 * version's URL, or the loader is live again.
 */

/**
 * @title Secret String
 * @deprecated true
 */
export default function disabledSecretString(): null {
  return null;
}
