import { PricingTable } from "../components/PricingTable";
import {
  AGENCY,
  AUDIT_LOOKS_AT,
  AUDIT_RECEIVES,
  MAILTO,
  PILOT_OPTIONS,
  WILL_NOT_DO,
} from "../data/offer";

export function HomePage() {
  return (
    <main id="content" className="page">
      <header className="hero">
        <h1 id="page-title" tabIndex={-1}>
          Small-Business AI Readiness Audits
        </h1>
        <p className="lede">
          Fixed-price written reviews and optional 2–4 week quick-win pilots by{" "}
          {AGENCY.person}, {AGENCY.name}, {AGENCY.city}.
        </p>
        <p>
          A fixed-price written review of where your team spends time on repeated
          questions, intake, and paperwork — and where a simple AI setup would help,
          or would not yet.
        </p>
      </header>

      <section className="split">
        <div>
          <h2>Who it is for</h2>
          <p>
            Owner-operated local businesses: preschools and childcare, independent
            vet clinics, dog boarding, and front-desk teams at dental or physical
            therapy offices. We stay on admin work. We do not use AI to give
            medical, dental, or legal advice.
          </p>
          <h2>What we look at</h2>
          <ul>
            {AUDIT_LOOKS_AT.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>What you receive</h2>
          <p>A short written audit with:</p>
          <ul>
            {AUDIT_RECEIVES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>If the honest answer is to wait, the report will say that.</p>
        </div>
      </section>

      <section>
        <h2>Fixed-price audit options</h2>
        <PricingTable showDiscussLink={false} />
      </section>

      <section>
        <h2>Optional 2–4 week pilots</h2>
        <p>After the audit, optional pilots can include:</p>
        <ul>
          {PILOT_OPTIONS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          Pilots are scoped and priced after the audit. We do not promise a number
          of hours saved, and a website helper is not sold as handling a set
          percentage of questions.
        </p>
      </section>

      <section className="boundary">
        <h2>Data-privacy boundary</h2>
        <p>
          Children&apos;s records, patient charts, pet medical details, insurance
          details, and payment details stay out of AI tools. Staff stay in control.
          We do not give clinical, dental, medical, or legal advice.
        </p>
        <h3>What we will not do</h3>
        <ul>
          {WILL_NOT_DO.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="contact">
        <h2>How it starts</h2>
        <p>
          We can send a free mini-diagnostic based only on a public website. It is
          a short note, not a sales call requirement. If it is useful, the paid
          audit is the next step. You decide.
        </p>
        <p>
          <a className="button" href={MAILTO}>
            Email {AGENCY.person}
          </a>
        </p>
        <p>
          <a href={MAILTO}>{AGENCY.email}</a>
        </p>
      </section>
    </main>
  );
}
