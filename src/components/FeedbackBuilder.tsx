import { useMemo, useState } from "react";
import { AGENCY } from "../data/offer";

type FeedbackBuilderProps = {
  businessName: string;
  areas: string[];
};

function buildMailto(businessName: string, selected: string[], notes: string) {
  const subject = `Scope feedback: ${businessName}`;
  const lines = [
    `Hello ${AGENCY.person},`,
    "",
    `This note is about the free mini-diagnostic for ${businessName}.`,
    "",
    "Areas that matter most:",
    ...(selected.length > 0 ? selected.map((area) => `- ${area}`) : ["- None selected yet"]),
    "",
    "Additions or changes:",
    notes.trim() || "(none)",
    "",
    "This message was drafted on the mini-diagnostic page. It is not sent until I send it from my email app.",
  ];
  const params = new URLSearchParams({
    subject,
    body: lines.join("\n"),
  });
  return `mailto:${AGENCY.email}?${params.toString()}`;
}

export function FeedbackBuilder({ businessName, areas }: FeedbackBuilderProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const [notes, setNotes] = useState("");

  const mailto = useMemo(
    () => buildMailto(businessName, selected, notes),
    [businessName, selected, notes],
  );

  function toggle(area: string) {
    setSelected((current) =>
      current.includes(area) ? current.filter((item) => item !== area) : [...current, area],
    );
  }

  return (
    <form
      className="feedback no-print"
      aria-labelledby="feedback-heading"
      onSubmit={(event) => event.preventDefault()}
    >
      <h2 id="feedback-heading">Scope and additions feedback</h2>
      <p>
        Check the areas that matter most, add anything you want changed, then open a
        draft in your email app. This page does not send the message.
      </p>
      <fieldset>
        <legend>Areas that matter most</legend>
        {areas.map((area) => {
          const id = `area-${area.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          return (
            <label key={area} className="check-row" htmlFor={id}>
              <input
                id={id}
                name="areas"
                type="checkbox"
                value={area}
                checked={selected.includes(area)}
                onChange={() => toggle(area)}
              />
              <span>{area}</span>
            </label>
          );
        })}
      </fieldset>
      <div className="field">
        <label htmlFor="feedback-notes">Anything you want added or changed</label>
        <textarea
          id="feedback-notes"
          name="notes"
          rows={5}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />
      </div>
      <div className="preview" aria-live="polite">
        <h3>Email draft preview</h3>
        <p>
          <strong>To:</strong> {AGENCY.email}
        </p>
        <p>
          <strong>Subject:</strong> Scope feedback: {businessName}
        </p>
        <pre>
          {selected.length > 0
            ? selected.map((area) => `• ${area}`).join("\n")
            : "No areas selected yet."}
          {"\n\n"}
          {notes.trim() || "No additions typed yet."}
        </pre>
      </div>
      <p>
        <a className="button" href={mailto}>
          Open feedback email
        </a>
      </p>
      <p className="hint">
        Opens your email app with this draft addressed to {AGENCY.email}. You review
        and send it yourself.
      </p>
    </form>
  );
}
