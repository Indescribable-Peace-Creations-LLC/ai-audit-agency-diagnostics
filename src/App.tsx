import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { getBusinessBySlug, normalizePath } from "./data/businesses";
import { DiagnosticPage } from "./pages/DiagnosticPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";

type AppProps = {
  url?: string;
};

export function App({ url }: AppProps) {
  const pathname = normalizePath(
    url ?? (typeof window === "undefined" ? "/" : window.location.pathname),
  );
  const slug = pathname === "/" ? "" : pathname.slice(1);
  const business = slug ? getBusinessBySlug(slug) : undefined;

  let page = <HomePage />;
  if (pathname !== "/" && business) {
    page = <DiagnosticPage business={business} />;
  } else if (pathname !== "/") {
    page = <NotFoundPage />;
  }

  return (
    <>
      <SiteHeader />
      {page}
      <SiteFooter />
    </>
  );
}

export function titleForPath(pathname: string): string {
  const path = normalizePath(pathname);
  if (path === "/") {
    return "Small-Business AI Readiness Audits | Indescribable Peace Creations";
  }
  const business = getBusinessBySlug(path.slice(1));
  if (business) {
    return `${business.name} mini-diagnostic | Indescribable Peace Creations`;
  }
  return "Page not found | Indescribable Peace Creations";
}

export function descriptionForPath(pathname: string): string {
  const path = normalizePath(pathname);
  if (path === "/") {
    return "Small-business AI readiness audits and quick-win pilots by Forrest A. Rogers, Indescribable Peace Creations, Graham, WA.";
  }
  const business = getBusinessBySlug(path.slice(1));
  if (business) {
    return `Free working mini-diagnostic for ${business.name} in ${business.city}, prepared from public website pages by Forrest A. Rogers.`;
  }
  return "This address is not one of the published pages.";
}
