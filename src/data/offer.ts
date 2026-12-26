export const AGENCY = {
  name: "Indescribable Peace Creations",
  person: "Forrest A. Rogers",
  city: "Graham, WA",
  email: "ceo@indescribablepeacecreations.com",
} as const;

export const MAILTO = `mailto:${AGENCY.email}`;

export type AuditTierId = "starter" | "standard" | "pilot-plan";

export type AuditTier = {
  id: AuditTierId;
  name: string;
  price: string;
  summary: string;
};

export const AUDIT_TIERS: AuditTier[] = [
  {
    id: "starter",
    name: "Starter Readiness Audit",
    price: "$250",
    summary:
      "A focused written review of repeated questions, intake, and paperwork, and of where a simple AI setup would help or would not yet.",
  },
  {
    id: "standard",
    name: "Standard AI Readiness Audit",
    price: "$350",
    summary:
      "A written review of 3 to 5 current workflows, the top places a practical pilot could help, and the places AI should not be used yet.",
  },
  {
    id: "pilot-plan",
    name: "Audit + Pilot Plan",
    price: "$500",
    summary:
      "The written audit plus a scoped plan for an optional 2–4 week pilot. Pilots are priced after the audit.",
  },
];

export const AUDIT_RECEIVES = [
  "3 to 5 workflows, described as they work now",
  "The top three places a practical pilot could help",
  "The places AI should not be used yet",
  "Risks, missing facts, and any policy or tool needs",
  "A 30-day way to check whether a pilot is worth keeping",
];

export const AUDIT_LOOKS_AT = [
  "The questions customers or parents ask again and again",
  "How a new client gets started: forms, PDFs, phone, email",
  "Where answers and policies live today",
  "Which tools you already use",
  "What information must stay out of AI tools",
];

export const PILOT_OPTIONS = [
  "A website FAQ helper for an agreed list of public questions, with handoff to a person",
  "A front-desk knowledge base or intake guide",
  "A staff ChatGPT or Claude rollout, with a one-page AI policy and short training",
  "Tool selection, if the audit shows a real tool gap",
];

export const WILL_NOT_DO = [
  "Put children's records, patient charts, or payment details into an AI tool",
  "Promise savings, revenue, or accuracy",
  "Send anything in your name, or change your website, without your approval",
];
