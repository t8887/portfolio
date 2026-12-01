/**
 * True for site pages ("/projects", "/#contact"), which use client-side routing.
 * Files ("/resume/cv.pdf") and other sites are not pages: they must load normally.
 */
export function isInternalHref(href: string): boolean {
  if (!href.startsWith("/") || href.startsWith("//")) return false;

  const path = href.split(/[?#]/)[0];
  return !/\.[a-z0-9]+$/i.test(path);
}
