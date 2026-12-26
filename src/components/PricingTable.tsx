import { AUDIT_TIERS, MAILTO, type AuditTierId } from "../data/offer";

type PricingTableProps = {
  recommendedIds?: AuditTierId[];
  recommendedNote?: string;
  showDiscussLink?: boolean;
};

export function PricingTable({
  recommendedIds = [],
  recommendedNote,
  showDiscussLink = true,
}: PricingTableProps) {
  return (
    <div className="pricing">
      {recommendedNote ? <p className="recommend-note">{recommendedNote}</p> : null}
      <div
        className="table-wrap"
        tabIndex={0}
        role="region"
        aria-label="Fixed-price AI Readiness Audit options"
      >
        <table>
          <caption>Fixed-price AI Readiness Audit options</caption>
          <thead>
            <tr>
              <th scope="col">Audit</th>
              <th scope="col">Price</th>
              <th scope="col">What it covers</th>
            </tr>
          </thead>
          <tbody>
            {AUDIT_TIERS.map((tier) => {
              const recommended = recommendedIds.includes(tier.id);
              return (
                <tr key={tier.id} className={recommended ? "is-recommended" : undefined}>
                  <th scope="row">
                    {tier.name}
                    {recommended ? (
                      <span className="recommend-label"> Recommended for this business</span>
                    ) : null}
                  </th>
                  <td>{tier.price}</td>
                  <td>{tier.summary}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {showDiscussLink ? (
        <p className="pricing-contact">
          <a className="button" href={MAILTO}>
            Email Forrest to discuss
          </a>
        </p>
      ) : null}
    </div>
  );
}
