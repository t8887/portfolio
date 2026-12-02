import "@fontsource-variable/eb-garamond";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/geist-mono";
import "./styles/main.scss";

import type { ReactNode } from "react";
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { BackToTop } from "~/components/layout/BackToTop/BackToTop";
import { Footer } from "~/components/layout/Footer/Footer";
import { Navbar } from "~/components/layout/Navbar/Navbar";
import { ScrollProgress } from "~/components/layout/ScrollProgress/ScrollProgress";
import { notFoundCopy } from "~/content/not-found";
import { site } from "~/content/site";
import { NotFound } from "~/features/not-found/NotFound";
import type { Route } from "./+types/root";

const built = new Date(__BUILD_DATE__);
const formatter = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });

/** Nav, footer and floating controls around every page's content. */
function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <Navbar
        brand={site.shortName}
        brandLabel={site.labels.home}
        skipLabel={site.labels.skipToContent}
        links={site.nav}
        work={{
          label: site.labels.work,
          items: site.sections.flatMap((section) =>
            section.description && section.icon
              ? [
                  {
                    href: `/#${section.id}`,
                    label: section.label,
                    description: section.description,
                    icon: section.icon,
                  },
                ]
              : [],
          ),
        }}
        resume={{ href: site.links.resume, label: site.labels.resume, ariaLabel: site.labels.resumeAria }}
        status={site.status}
        menu={{ open: site.labels.openMenu, close: site.labels.closeMenu }}
        socials={site.socials}
      />
      {children}
      <Footer
        brand={site.shortName}
        tagline={site.footer.tagline}
        columns={site.footer.columns}
        elsewhere={{ title: site.footer.elsewhereTitle, items: site.socials }}
        resume={{
          title: site.footer.resumeTitle,
          href: site.links.resume,
          label: site.labels.resume,
          ariaLabel: site.labels.resumeAria,
        }}
        copyright={`© ${built.getUTCFullYear()} ${site.name}`}
        updated={`${site.labels.lastUpdated} ${formatter.format(built)}`}
      />
      <BackToTop label={site.labels.backToTop} />
    </>
  );
}

/** The HTML shell shared by every page. */
export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <Shell>
      <main id="main">
        <Outlet />
      </main>
    </Shell>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  const copy = notFoundCopy;

  return (
    <Shell>
      <main id="main">
        <NotFound
          documentTitle={`${notFound ? copy.title : copy.errorTitle} · ${site.name}`}
          heading={notFound ? copy.heading : copy.errorHeading}
          code={notFound ? copy.code : copy.errorText}
          home={{ href: "/", label: copy.homeLabel }}
          projects={{ href: "/projects", label: copy.projectsLabel }}
        >
          {import.meta.env.DEV && error instanceof Error && <pre>{error.stack}</pre>}
        </NotFound>
      </main>
    </Shell>
  );
}
