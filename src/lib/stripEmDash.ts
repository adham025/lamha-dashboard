/** Remove U+2014 em dashes from CMS/FAQ copy loaded from the database. */
export function stripEmDash(text: string): string {
  return text.replace(/ — /g, '. ').replace(/—/g, ', ')
}