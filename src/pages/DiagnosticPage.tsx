import { FeedbackBuilder } from "../components/FeedbackBuilder";
import { PricingTable } from "../components/PricingTable";
import type { Business } from "../data/businesses";
import { AGENCY, MAILTO } from "../data/offer";

type DiagnosticPageProps = {
  business: Business;
};

function isUrl(value: string) {
  return value.startsWith("http://") || value.startsWith("https://");
}

export function DiagnosticPage({ business }: DiagnosticPageProps) {
  return (
    <main id="content" className="page">
      <header className="hero">
        <h1 id="page-title" tabIndex={-1}>
          {business.name}
        </h1>
        <p className="lede">
          {business.city}
          <span aria-hidden="true"> · </span>
          Checked {business.dateChecked}
        </p>
        <p>{business.opening}</p>
        <p className="meta-line">
          {business.industry}
          <span aria-hidden="true"> · </span>
          {business.location}
        </p>
        <p>
          Website:{" "}
          <a href={business.website} rel="noreferrer">
            {business.website}
          </a>
        </p>
      </header>

      <section className="split">
        <div>
          <h2>What we observed on your public pages</h2>
          <ol className="findings">
            {business.observations.map((observation) => (
              <li key={observation.text}>
                <p>{observation.text}</p>
                {observation.links && observation.links.length > 0 ? (
                  <p className="source-links">
                    {observation.links.map((link, index) => (
                      <span key={link.href}>
                        {index > 0 ? " · " : null}
                        <a href={link.href} rel="noreferrer">
                          {link.label}
                        </a>
                      </span>
                    ))}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
          <h3>Pages checked</h3>
          <ul className="page-list">
            {business.pagesChecked.map((page) => (
              <li key={page}>
                {isUrl(page) ? (
                  <a href={page} rel="noreferrer">
                    {page}
                  </a>
                ) : (
                  page
                )}
              </li>
            ))}
          </ul>
        </div>
        <aside className="boundary">
          <h2>What we are not claiming and the data boundary</h2>
          <ul>
            {business.notClaiming.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3>Admin-only data boundary</h3>
          <ul>
            {business.dataBoundary.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>Staff stay in control. Nothing is sent in the business&apos;s name, and the website is not changed, without approval.</p>
        </aside>
      </section>

      <section>
        <h2>Why this might matter</h2>
        <p>{business.whyItMatters}</p>
      </section>

      <section>
        <h2>Where a practical quick-win pilot could help (2–4 weeks)</h2>
        <h3>{business.pilotTitle}</h3>
        <p>{business.pilotBody}</p>
        <p>
          Pilots are scoped and priced after a paid audit. This note does not
          promise hours saved.
        </p>
        <FeedbackBuilder businessName={business.name} areas={business.feedbackAreas} />
      </section>

      <section>
        <h2>Fixed-price AI Readiness Audit options</h2>
        <p>{business.recommendedAudit}</p>
        <PricingTable
          recommendedIds={business.recommendedTierIds}
          recommendedNote={business.recommendedNote}
          showDiscussLink={false}
        />
        <div className="action-row">
          <a className="button" href={MAILTO}>
            Email Forrest to discuss
          </a>
          <button className="button button-secondary no-print" type="button" onClick={() => window.print()}>
            Print / Save as PDF
          </button>
        </div>
        <p className="hint">
          Print / Save as PDF uses your browser&apos;s print dialog. Contact:{" "}
          {AGENCY.person}, {AGENCY.email}.
        </p>
      </section>
    </main>
  );
}
