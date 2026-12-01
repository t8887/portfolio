/** Site-relative paths ("/projects", "/#contact") use client-side routing; everything else is external. */
export function isInternalHref(href: string): boolean {
  return href.startsWith("/") && !href.startsWith("//");
}
