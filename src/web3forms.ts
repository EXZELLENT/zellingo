// The access key lives only in src/data/site.json. Nothing here, and nothing in the forms, hardcodes one.
/** True only when site.json holds a real Web3Forms access key. Empty, whitespace and the placeholder keep the forms off. */
export function web3formsReady(key: string | null | undefined): boolean {
  const value = (key ?? '').trim();
  return value.length > 0 && !/placeholder/i.test(value);
}
