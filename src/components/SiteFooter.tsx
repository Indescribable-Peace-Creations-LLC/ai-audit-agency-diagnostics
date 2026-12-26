import { AGENCY, MAILTO } from "../data/offer";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>
        {AGENCY.name}
        <span aria-hidden="true"> · </span>
        {AGENCY.city}
      </p>
      <p>
        <a href={MAILTO}>{AGENCY.email}</a>
      </p>
    </footer>
  );
}
