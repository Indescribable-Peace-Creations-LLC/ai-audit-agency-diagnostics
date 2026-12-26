import { AGENCY } from "../data/offer";

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#content">
        Skip to main content
      </a>
      <div className="site-header-inner">
        <a className="brand" href="/">
          {AGENCY.name}
        </a>
        <p className="brand-meta">
          {AGENCY.person}
          <span aria-hidden="true"> · </span>
          {AGENCY.city}
        </p>
      </div>
    </header>
  );
}
