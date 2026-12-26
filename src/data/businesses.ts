import type { AuditTierId } from "./offer";

export type Observation = {
  text: string;
  links?: { label: string; href: string }[];
};

export type Business = {
  slug: string;
  name: string;
  city: string;
  industry: string;
  location: string;
  website: string;
  dateChecked: string;
  pagesChecked: string[];
  opening: string;
  observations: Observation[];
  whyItMatters: string;
  recommendedTierIds: AuditTierId[];
  recommendedNote: string;
  recommendedAudit: string;
  pilotTitle: string;
  pilotBody: string;
  feedbackAreas: string[];
  notClaiming: string[];
  dataBoundary: string[];
};

const ADMIN_BOUNDARY =
  "No patient, child, parent, pet medical, insurance, or payment records ever enter AI tools. This work does not give clinical, dental, medical, or veterinary advice. Staff stay in control of every answer.";

export const BUSINESSES: Business[] = [
  {
    slug: "early-learning-academy",
    name: "Early Learning Academy and Preschool",
    city: "Graham, WA",
    industry: "Family-owned preschool and childcare",
    location: "13202 224th St E, Graham, WA 98338",
    website: "https://www.earlylearningacademyandpreschool.com/",
    dateChecked: "December 24, 2026 (PT)",
    pagesChecked: [
      "https://www.earlylearningacademyandpreschool.com/",
      "https://www.earlylearningacademyandpreschool.com/about-us",
      "https://www.earlylearningacademyandpreschool.com/program",
      "https://www.earlylearningacademyandpreschool.com/school-closure-info",
      "https://www.earlylearningacademyandpreschool.com/center-updates",
      "https://www.earlylearningacademyandpreschool.com/employment",
      "https://www.earlylearningacademyandpreschool.com/contact-us",
    ],
    opening:
      "This is a free working mini-diagnostic prepared from the public website pages of Early Learning Academy and Preschool by Forrest A. Rogers of Indescribable Peace Creations.",
    observations: [
      {
        text: 'The homepage says the center is enrolling ages 1 to 5, offers "Free Registration, Plus 50.00 off Tuition for 4 weeks," and tells parents: "Call Director for details and how it works" and "NOW ENROLLING CALL (360) 893-2717 & ask for Amy." The offer details are not written on the page.',
      },
      {
        text: 'The page titled "Pricing/Specials" (Center Updates) says "Pricing/Specials Coming Soon..."',
        links: [
          {
            label: "Center Updates",
            href: "https://www.earlylearningacademyandpreschool.com/center-updates",
          },
        ],
      },
      {
        text: 'The School Closure Info page says "Closure Information Coming Soon..."',
        links: [
          {
            label: "School Closure Info",
            href: "https://www.earlylearningacademyandpreschool.com/school-closure-info",
          },
        ],
      },
      {
        text: 'There is no FAQ page in the site navigation. The contact page says staff "is available Monday through Friday to answer all of your questions."',
      },
      {
        text: 'The homepage schedule block says "ELAP Schedules Hours 5:30-6:00" without AM/PM. The footer says opening hours are Mon–Fri 5:30 am–9:00 pm and Saturday 8:00 am–9:00 pm. A parent cannot tell from the schedule block alone whether 6:00 means evening.',
      },
    ],
    whyItMatters:
      "Enrollment, tuition specials, closures, and hours are questions parents tend to ask more than once. On this site, several of those answers are either \"call the director,\" \"coming soon,\" or split between two hour listings. That is a public-site observation only. It does not show how many calls the center actually gets.",
    recommendedTierIds: ["standard"],
    recommendedNote: "Recommended for this center: Standard AI Readiness Audit, $350.",
    recommendedAudit:
      "Map parent inquiry, enrollment, and closure communication. Note what must stay out of AI tools: children's names, health, attendance, and family records.",
    pilotTitle: "Parent FAQ helper",
    pilotBody:
      "A parent FAQ helper, built only from answers the director approves: enrollment steps, the current special, hours, tours, and where closure notices will be posted. It should hand off to the phone or email. It should not collect child information. A short staff note on what never goes into an AI tool can be included.",
    feedbackAreas: [
      "Enrollment steps and the current special, in director-approved wording",
      "Hours, tours, and where closure notices will be posted",
      "Handoff to phone or email, with no child information collected",
      "A short staff note on what never goes into an AI tool",
    ],
    notClaiming: [
      "No hours-saved estimate.",
      "No claim that the center lacks internal closure procedures. The public pages simply do not publish them yet.",
    ],
    dataBoundary: [
      ADMIN_BOUNDARY,
      "Children's names, health, attendance, and family records stay out of AI tools.",
      "The helper would not collect child information.",
    ],
  },
  {
    slug: "firgrove-vet",
    name: "Firgrove Veterinary Clinic",
    city: "Puyallup, WA",
    industry: "Independent veterinary clinic",
    location: "14816 Meridian East, Puyallup, WA 98375",
    website: "https://www.firgrovevet.com/",
    dateChecked: "December 24, 2026 (PT)",
    pagesChecked: [
      "https://www.firgrovevet.com/",
      "https://www.firgrovevet.com/hospital-forms",
      "https://www.firgrovevet.com/walk-in-wednesdays",
      "https://www.firgrovevet.com/pet-insurance",
      "https://www.firgrovevet.com/pages-sitemap.xml",
    ],
    opening:
      "This is a free working mini-diagnostic prepared from the public website pages of Firgrove Veterinary Clinic by Forrest A. Rogers of Indescribable Peace Creations.",
    observations: [
      {
        text: 'The Hospital Forms page lists many forms: client information update, cancellation policy, client rights and responsibilities, pre-appointment questionnaire, boarding admit, medical admit, blood glucose curve admit, anesthetic admit, and ultrasound / echocardiogram admit. It also says: "Unsure which form you need? Please contact us. We\'re happy to send it directly to you."',
        links: [
          {
            label: "Hospital Forms",
            href: "https://www.firgrovevet.com/hospital-forms",
          },
        ],
      },
      {
        text: 'On that same forms page, several buttons are labeled only "Complete Form," with no form name next to them in the page text.',
      },
      {
        text: 'The homepage says walk-in wait times are handled by phone or text: "Call or text us at (253) 848-1563 to find out about current wait times." The Walk-In Wednesdays page repeats that wait times depend on the day and asks people to call or text.',
      },
      {
        text: 'The homepage lists "CALL, TEXT, OR FAX US: 253-848-1563" and also lists Fax as (253) 848-1563, the same number as the phone.',
      },
      {
        text: 'The homepage hours note says "Beginning Sept. 5, Firgrove is no longer open on Saturdays," and a nearby block is headed "March 2024." Those dates may be stale. This is noted as something to confirm, not as a proven error.',
      },
    ],
    whyItMatters:
      'New and returning clients are asked to pick among several admit and consent forms, and the page itself expects some people to be unsure and to contact the clinic. Wait-time questions are also routed to a call or text. A clearer "which form, and what to bring" guide could sit beside the existing forms. It would not replace clinical judgment.',
    recommendedTierIds: ["standard"],
    recommendedNote: "Recommended for this clinic: Standard AI Readiness Audit, $350.",
    recommendedAudit:
      "Map form selection, pre-visit questions, and routine client messages. Pet medical records and owner payment details stay out of AI tools.",
    pilotTitle: "Front-desk knowledge base and intake guide",
    pilotBody:
      "A plain list of which form matches which visit, written from the clinic's own form descriptions, plus approved answers for hours, walk-in Wednesdays, and how to ask about wait times. Staff review every answer. No diagnosis, no medication advice.",
    feedbackAreas: [
      "Which form matches which visit, from the clinic's own form descriptions",
      "Approved answers for hours and Walk-In Wednesdays",
      "How clients should ask about current wait times",
      "Staff review of every answer, with no diagnosis or medication advice",
    ],
    notClaiming: [
      "No estimate of phone volume.",
      "No claim that the unlabeled buttons fail to open the right form. The visible labels on the page are what was observed.",
    ],
    dataBoundary: [
      ADMIN_BOUNDARY,
      "Pet medical records and owner payment details stay out of AI tools.",
      "No diagnosis and no medication advice.",
    ],
  },
  {
    slug: "puyallup-valley-pt",
    name: "Puyallup Valley Physical Therapy",
    city: "Puyallup, WA",
    industry: "Privately owned physical therapy clinic",
    location: "2520 7th Street SE, Puyallup, WA 98374",
    website: "https://puyallupvalleyphysicaltherapy.com/",
    dateChecked: "December 24, 2026 (PT)",
    pagesChecked: [
      "https://puyallupvalleyphysicaltherapy.com/",
      "https://puyallupvalleyphysicaltherapy.com/contact/",
      "https://puyallupvalleyphysicaltherapy.com/resources/",
    ],
    opening:
      "This is a free working mini-diagnostic prepared from the public website pages of Puyallup Valley Physical Therapy by Forrest A. Rogers of Indescribable Peace Creations.",
    observations: [
      {
        text: 'The Patient Information page tells new patients to download forms: "Patient Forms. Click on the links below to download our patient forms. Patient Record. Patient Intake." The linked files are PDFs. The upload path is dated 2019/10.',
        links: [
          {
            label: "Patient Information",
            href: "https://puyallupvalleyphysicaltherapy.com/resources/",
          },
          {
            label: "Patient Record PDF",
            href: "https://puyallupvalleyphysicaltherapy.com/wp-content/uploads/2019/10/PATIENT-REGISTRATION-RECORD-PVPT.pdf",
          },
          {
            label: "Patient Intake PDF",
            href: "https://puyallupvalleyphysicaltherapy.com/wp-content/uploads/2019/10/Patient-Intake.pdf",
          },
        ],
      },
      {
        text: 'The same page says to "Arrive at your appointment with your physical therapy prescription" and to bring "a copy of your completed paperwork," plus insurance card, workers\' compensation claim details, or auto-insurance / attorney-lien information when those apply.',
      },
      {
        text: 'The contact page says staff answer questions "regarding insurance or treatment" when patients call or visit. It lists phone (253) 848-2309 and fax (253) 848-8407.',
      },
      {
        text: 'The contact form asks for name, email, and message, and includes a simple arithmetic check ("12 + 14 ="). It is not an online intake form.',
      },
    ],
    whyItMatters:
      'First-visit prep is explained in text, but the paperwork itself is a PDF download, and insurance questions are described as something patients raise by calling or visiting. An admin guide could put "what to download, what to bring, and what the first visit covers" in one place. It should not answer clinical questions.',
    recommendedTierIds: ["standard"],
    recommendedNote: "Recommended for this clinic: Standard AI Readiness Audit, $350.",
    recommendedAudit:
      "Limit the scope to front-desk admin: first-visit instructions, forms, and insurance-document questions. Patient health information stays out of AI tools.",
    pilotTitle: "Front-desk knowledge base and intake guide",
    pilotBody:
      "A staff guide, plus an optional plain first-visit checklist on the website, copied from the clinic's existing Patient Information page. No symptom advice. No patient records in the tool.",
    feedbackAreas: [
      "What to download before the first visit",
      "What to bring: completed paperwork, prescription, and insurance details",
      "Insurance-document questions that stay on the front desk",
      "Optional public first-visit checklist copied from the existing Patient Information page",
    ],
    notClaiming: [
      "The 2019 upload folder does not prove the PDF content is outdated. It only shows where the files are stored.",
      "No claim about how intake is handled inside the clinic.",
    ],
    dataBoundary: [
      ADMIN_BOUNDARY,
      "Patient health information and patient records stay out of AI tools.",
      "No symptom advice and no clinical answers.",
    ],
  },
  {
    slug: "graham-family-dental",
    name: "Graham Family Dental Care",
    city: "Graham, WA",
    industry: "Family dental office",
    location: "10221 198th St E Suite 100, Graham, WA 98338",
    website: "https://www.grahamdentists.com/",
    dateChecked: "December 24, 2026 (PT)",
    pagesChecked: [
      "https://www.grahamdentists.com/",
      "https://www.grahamdentists.com/patient-info",
      "https://www.grahamdentists.com/payment-plans",
      "https://www.grahamdentists.com/contact",
    ],
    opening:
      "This is a free working mini-diagnostic prepared from the public website pages of Graham Family Dental Care by Forrest A. Rogers of Indescribable Peace Creations.",
    observations: [
      {
        text: 'The Patient Information page says new patients should "arriv[e] a few minutes early for your first visit to complete any necessary paperwork." No downloadable new-patient forms are linked on that page.',
      },
      {
        text: 'The same page says dental insurance "can seem daunting and, at times, confusing," lists PPO plans the office accepts, and says "If you don\'t see your insurance listed, give us a call!" It also says questions can go to (253) 875-2900.',
      },
      {
        text: "The site navigation has no FAQ page. The homepage text checked does not include an FAQ.",
      },
      {
        text: "The Payment Plans page title and meta description mention flexible payment plans, and the page includes a Cherry financing widget. The Patient Information page separately says the office accepts CareCredit. Payment options are split across those two places rather than explained in one short patient answer. This is not a claim that the Cherry widget fails to load.",
      },
      {
        text: "Appointment requests use an online form that asks whether it is a first visit and what type of appointment is wanted. That form is a request, not a confirmed booking, based on the fields shown.",
      },
    ],
    whyItMatters:
      "First-visit paperwork, insurance, and payment questions are common front-desk topics. Here, paperwork is done on arrival, insurance questions that are not on the list go to a phone call, and payment options are described on more than one page. A staff answer guide could collect the office's own approved wording. It must not give dental advice.",
    recommendedTierIds: ["standard"],
    recommendedNote: "Recommended for this office: Standard AI Readiness Audit, $350.",
    recommendedAudit:
      "Admin only: new-patient paperwork, insurance questions, scheduling requests, and payment options. Patient records stay out of AI tools.",
    pilotTitle: "Front-desk knowledge base for staff",
    pilotBody:
      "Approved answers on first-visit paperwork, the insurance list, CareCredit and the payment-plan page, and how appointment requests work. Optional later: a public FAQ that uses only those approved answers and tells patients to call for anything clinical.",
    feedbackAreas: [
      "First-visit paperwork completed on arrival",
      "The published insurance list, and when to call the office",
      "CareCredit and the Payment Plans page in one staff answer",
      "How online appointment requests work",
    ],
    notClaiming: [
      "No claim that patients cannot book online. The site links to an online appointment request and a booking link.",
      "No claim about internal insurance verification.",
    ],
    dataBoundary: [
      ADMIN_BOUNDARY,
      "Patient records stay out of AI tools.",
      "No dental advice. Anything clinical stays with the office.",
    ],
  },
  {
    slug: "kellys-creature-comforts",
    name: "Kelly's Creature Comforts LLC",
    city: "Buckley, WA",
    industry: "Dog boarding and dog daycare",
    location:
      "Buckley, WA. The site says it serves Buckley, Bonney Lake, Graham, and Sumner. A map link on the contact page uses 15716 WA-165, Buckley, WA 98321.",
    website: "https://www.kellyscreaturecomforts.com/",
    dateChecked: "December 24, 2026 (PT)",
    pagesChecked: [
      "https://www.kellyscreaturecomforts.com/",
      "https://www.kellyscreaturecomforts.com/hotel-boarding-for-dogs",
      "https://www.kellyscreaturecomforts.com/dog-daycare",
      "https://www.kellyscreaturecomforts.com/add-on-services",
      "https://www.kellyscreaturecomforts.com/faqs",
      "https://www.kellyscreaturecomforts.com/about",
      "https://www.kellyscreaturecomforts.com/contact",
    ],
    opening:
      "This is a free working mini-diagnostic prepared from the public website pages of Kelly's Creature Comforts LLC by Forrest A. Rogers of Indescribable Peace Creations.",
    observations: [
      {
        text: 'Every page checked shows the header line "Business Tagline Lorem Ipsum Dolor." The footer also shows unfilled template text, including "{{placeholder_retargeting_pixel}}" and "{{placeholder_footer_reserve1}}" through "{{placeholder_footer_reserve6}}."',
      },
      {
        text: 'The boarding page says "We offer free estimates via phone or email." The boarding fee is listed as $65.00, with drop-off and pickup windows, but the estimate itself is by phone or email.',
      },
      {
        text: "Daycare fees are on the daycare page: $30.00 per day (5+ hours), $20.00 per half day (1–4 hours), and $10.00 per day special handling. Add-on prices are not listed; the add-on page says to ask at booking.",
      },
      {
        text: 'The FAQ page answers several boarding questions: no breed restrictions, owners supply food, medication can be given if the owner provides it, dogs must be spayed or neutered, and an initial visit cannot be the same day as boarding ("we need at least two days"). Those answers exist, but they are on the FAQ page rather than next to the booking request.',
      },
      {
        text: 'The hero area on several pages says "Hours: Request Call Back," while the About and Contact pages list business hours as Mon–Sun 9:00 am–6:00 pm.',
      },
      {
        text: 'Map links on the site include unrelated place labels in the URL, including "Eric\'s Auto Shops" and "Hibu Plumbers," next to the Buckley address. That looks like leftover template or map-embed text.',
      },
    ],
    whyItMatters:
      "Boarding rules, fees, food, vaccines or spay/neuter requirements, and the required first visit are the questions a new boarding client has to piece together across the FAQ, daycare, and boarding pages. Estimates are offered by phone or email. A single approved answer set could help staff reply consistently. The leftover template text is a website issue, separate from the AI pilot.",
    recommendedTierIds: ["starter", "standard"],
    recommendedNote:
      "Recommended: Starter Readiness Audit at $250 if you only want the repeated-question map, or Standard AI Readiness Audit at $350 if you want workflows, where booking information lives, and a pilot plan.",
    recommendedAudit:
      "$250 if the work is only the repeated-question map. $350 if it should also cover workflows, where booking information lives, and a pilot plan.",
    pilotTitle: "Client FAQ helper for boarding and daycare",
    pilotBody:
      "Uses only answers already published or approved by the owner: fees, food, spay/neuter, the two-step first visit, drop-off windows, and add-ons. It hands off to phone, text, or email for estimates and availability. It does not book stays on its own.",
    feedbackAreas: [
      "Boarding and daycare fees already published on the site",
      "Food, spay/neuter, and the first visit at least two days before boarding",
      "Drop-off windows and add-on questions",
      "Handoff to phone, text, or email for estimates and availability",
    ],
    notClaiming: [
      'No claim that the $65 boarding fee is per night; the page says "Our boarding fee is $65.00" and does not say the unit in that sentence.',
      "No claim about how estimates are prepared internally.",
    ],
    dataBoundary: [
      ADMIN_BOUNDARY,
      "Pet medical details, owner payment details, and booking records stay out of AI tools.",
      "The helper would not book stays and would not give veterinary advice.",
    ],
  },
  {
    slug: "grant-spangle-pt",
    name: "Grant Spangle Physical Therapy",
    city: "Gig Harbor, WA",
    industry: "Privately owned outpatient physical therapy clinic",
    location: "7306 Stinson Ave, Gig Harbor, WA 98335",
    website: "https://grantspangle.com/",
    dateChecked: "December 25, 2026 (PT)",
    pagesChecked: [
      "Homepage",
      "Patient Forms",
      "Insurance and Billing",
      "Services",
      "Our Staff",
      "About",
    ],
    opening:
      "This is a free working mini-diagnostic prepared from the public website pages of Grant Spangle Physical Therapy by Forrest A. Rogers of Indescribable Peace Creations.",
    observations: [
      {
        text: 'The Patient Forms page says: "Use the links below if you would like to fill out new patient paperwork prior to your Initial evaluation."',
      },
      {
        text: "The forms linked from that page were requested on December 25, 2026, and each returned HTTP 404. The listed forms are Patient Demographics, Patient Symptoms, Low Back Index, Medical History, Neck Index, Current Medications, MVA / Labor and Industries Form, Cancellation Policy, Lower Extremity Index, and Upper Extremity Index. The file paths are older WordPress upload paths, and the site now identifies itself as Squarespace.",
      },
      {
        text: "The Insurance and Billing page asks patients to call their insurance company before the initial appointment. It lists what the clinic tries to check: deductible, co-pay, visit maximum, prescription, and prior authorization. It also lists accepted insurers, including AARP, Aetna, Medicare, Premera, Regence, and United Healthcare.",
      },
      {
        text: "The navigation is Patient Forms, Insurance and Billing, Services, Our Staff, and About. There is no FAQ link. The /contact and /faq addresses returned 404.",
      },
      {
        text: "The Our Staff page lists five clinicians: Paul Purdue, BS, PTA; Stephanie Hanson, MPT; Tami Roehr, MPT, DPT; Laura Mizumoto, DPT; and Cheri J Grant, M.S., PT.",
      },
    ],
    whyItMatters:
      "A new patient who follows the Patient Forms page is invited to complete paperwork before the first visit, and the linked files did not open on the day they were checked. Insurance questions sit on a separate page. A staff guide could say which blank forms the clinic still uses, where the current files live, and what to tell someone who cannot download a form. It would stay on paperwork and published insurance steps. It would not give physical therapy advice.",
    recommendedTierIds: ["standard"],
    recommendedNote: "Recommended for this clinic: Standard AI Readiness Audit, $350.",
    recommendedAudit:
      "Admin only: the first-visit paperwork path, the form links that returned 404, and the published insurance checklist. Completed patient forms stay out of AI tools.",
    pilotTitle: "Staff first-visit paperwork and insurance guide",
    pilotBody:
      "A staff-only document listing which blank forms are current, where those files live, what to tell a patient who cannot download a form, and the published insurance checklist. If the clinic wants a public page draft later, that draft would be for owner approval and would not be published by us. No public chatbot. No patient records in any AI tool.",
    feedbackAreas: [
      "Which blank forms are current, and where those files live",
      "What to tell a patient who cannot download a form",
      "The published insurance checklist",
      "A later public-page draft only if the owner wants to approve one",
    ],
    notClaiming: [
      "We are not claiming the clinic has no forms offline, that patients cannot get paperwork another way, or that the practice is a solo clinic. The staff page lists five clinicians.",
      "A 404 on December 25, 2026 shows those links did not open that day. It does not show how the clinic handles paperwork inside the office.",
      "No hours-saved estimate.",
    ],
    dataBoundary: [
      ADMIN_BOUNDARY,
      "Completed patient forms and patient records stay out of AI tools.",
      "No physical therapy advice. No public chatbot in this pilot.",
    ],
  },
  {
    slug: "basic-steps-learning",
    name: "Basic Steps Learning Center",
    city: "Kent, WA",
    industry:
      "Independent preschool, PreK, transitional kindergarten, tutoring, and summer programs",
    location:
      "Plaza by the Green, 24437 Russell Rd, Kent, WA 98032. The Contact page lists Suite 204. The Location page lists Suite 208.",
    website: "https://www.basicstepslearning.com/",
    dateChecked: "December 25, 2026 (PT)",
    pagesChecked: [
      "Homepage",
      "Tuition",
      "Registration",
      "New Student Registration",
      "Returning Students",
      "Contact Us",
      "Tour",
      "Location",
      "Calendar",
      "About Us",
      "Program Schedule",
      "FAQs",
      "Coop",
      "Locations",
    ],
    opening:
      "This is a free working mini-diagnostic prepared from the public website pages of Basic Steps Learning Center by Forrest A. Rogers of Indescribable Peace Creations.",
    observations: [
      {
        text: "An FAQ page is live at https://www.basicstepslearning.com/faqs/. The main navigation does not include FAQs, and the FAQ page was not linked from the homepage HTML.",
        links: [
          {
            label: "FAQs",
            href: "https://www.basicstepslearning.com/faqs/",
          },
        ],
      },
      {
        text: 'The FAQ page still describes a Cooperative Preschool Program for 2 to 3 year olds and an elementary school program. The About page says the Coop and Elementary Programs ended in June 2024. The coop page title says "Cooperative (Co-op) Preschool Program (CANCELED)".',
      },
      {
        text: "The FAQ tuition example uses $6.75 per 45-minute session and a $65 annual registration fee. The Tuition page lists $10 per 45-minute session and a $100 annual registration fee, or $50 for summer only. These figures are what each page showed. They are not treated here as the current price.",
      },
      {
        text: "The FAQ re-entry text says parents must pay a $15 fee, or $65 if the annual registration fee is due. The Tuition page says parents who re-enter must pay the $100 registration fee again.",
      },
      {
        text: "The Contact page lists Suite 204 and business hours Monday through Friday, 9:00am to 4:00pm. The Location page lists Suite 208 and business hours Monday through Friday, 8:30am to 4:30pm. The footer on the checked pages says Monday through Friday, 9am to 4pm. The About page says classes run from 8:30am to 6:00pm, which is a program span and may not be office hours.",
      },
      {
        text: 'The Registration page label reads "New Student / Sign Up for FREE Classes / Co-Op / K-1 Registration Form". New Student Registration says to schedule a tour first, and that a faster response comes through text instead of email. The Contact page repeats the text preference.',
      },
    ],
    whyItMatters:
      "Parents looking for tuition, fees, programs, the suite number, or hours can find different answers depending on which page they open. The FAQ page exists, so the issue is not a missing FAQ. The issue is that the FAQ is not in the main menu and it disagrees with newer pages on prices, fees, and programs that have ended. A director-approved staff enrollment guide could list the answers the director confirms are current. It would not rewrite the public site.",
    recommendedTierIds: ["standard"],
    recommendedNote: "Recommended for this center: Standard AI Readiness Audit, $350.",
    recommendedAudit:
      "Admin only: parent enrollment questions across the tuition, FAQ, registration, contact, and location pages, including the places those pages disagree. Child and parent records stay out of AI tools.",
    pilotTitle: "Director-approved staff enrollment guide",
    pilotBody:
      "A staff document listing the current director-confirmed answers for programs offered, tuition, registration fees, tour before registration, text versus email, payment methods, suite number, and hours. A second piece can be a marked draft of FAQ corrections for the director to approve. Nothing is published by us. Not a public chatbot.",
    feedbackAreas: [
      "Director-confirmed programs, tuition, and registration fees",
      "Tour before registration, and text versus email",
      "Suite number and hours as the director confirms them",
      "A marked FAQ correction draft for the director to approve",
    ],
    notClaiming: [
      "We are not claiming the school has no FAQ, that parents cannot find tuition, or that staff are overloaded. The FAQ exists. It is not in the main menu, and it disagrees with newer pages.",
      "No hours-saved estimate.",
      "The old FAQ prices are not presented as the current prices.",
    ],
    dataBoundary: [
      ADMIN_BOUNDARY,
      "Child and parent records stay out of AI tools.",
      "Nothing is published by us. This is not a public chatbot.",
    ],
  },
  {
    slug: "luck-dental-center",
    name: "Luck Dental Center",
    city: "Olympia, WA",
    industry: "Independent dental office",
    location: "1808 State Ave NE, Olympia, WA 98506",
    website: "https://www.luckdentalhub.com/",
    dateChecked: "December 25, 2026 (PT)",
    pagesChecked: [
      "Homepage",
      "About",
      "Services",
      "Contact Us",
      "New Patient Welcome PDF",
      "Health History PDF",
      "Payment Policy PDF",
      "HIPAA PDF",
    ],
    opening:
      "This is a free working mini-diagnostic prepared from the public website pages of Luck Dental Center by Forrest A. Rogers of Indescribable Peace Creations.",
    observations: [
      {
        text: "The menu puts patient paperwork up front: Patient Forms, NP Welcome, HHX, Payment Policy, and HIPAA, along with Pay Online.",
      },
      {
        text: "The linked PDFs for NP Welcome, HHX, Payment Policy, and HIPAA returned HTTP 200 and opened as PDF files on December 25, 2026.",
      },
      {
        text: "The NP Welcome PDF is a blank new-patient form. It asks for name, date of birth, Social Security number, insurance details, and appointment confirmation preference (text, email, or both). Only the blank template was reviewed.",
      },
      {
        text: "The Payment Policy PDF says the office files dental claims, lists cards, cash, check, insurance, and CareCredit, requires 24 hours notice to cancel, and states a $75 missed appointment fee.",
      },
      {
        text: "The Contact page lists office hours, address, phone, email, and a contact form. The /faq address returned 404. No FAQ page and no chat helper were found.",
      },
    ],
    whyItMatters:
      "The blank new-patient PDFs and the payment policy are already posted and reachable. The useful admin question is how the front desk reuses those public documents when patients ask which form to complete, how cancellation and missed appointments are handled, or how appointment confirmations are preferred. A staff guide can collect the office's own wording from those blank files. It should not give dental advice, and completed forms should stay out of AI tools.",
    recommendedTierIds: ["starter"],
    recommendedNote: "Recommended for this office: Starter Readiness Audit, $250.",
    recommendedAudit:
      "A focused review of how staff reuse the blank new-patient PDFs, the payment policy, and confirmation preferences. Patient records stay out of AI tools.",
    pilotTitle: "Staff front-desk guide",
    pilotBody:
      "A guide for new-patient paperwork, payment policy, and confirmation preferences. Built from the blank PDFs and public pages: which form to send, what the payment policy says about cancellation and missed appointments, and that the welcome form asks how the patient prefers appointment confirmations. Not a public chatbot.",
    feedbackAreas: [
      "Which blank new-patient form to send",
      "Cancellation notice and the missed-appointment fee from the payment policy",
      "Appointment confirmation preference: text, email, or both",
      "Keeping completed forms out of AI tools",
    ],
    notClaiming: [
      "We are not claiming patients cannot find forms, that the office lacks online payment, or that a missing FAQ means high call volume. The linked patient PDFs opened.",
      "No hours-saved estimate.",
    ],
    dataBoundary: [
      ADMIN_BOUNDARY,
      "Completed forms and patient records stay out of AI tools. Only the blank templates were reviewed.",
      "No dental advice. Not a public chatbot.",
    ],
  },
  {
    slug: "westside-dental",
    name: "Westside Dental",
    city: "Olympia, WA",
    industry: "Independent dental office",
    location: "3011 Limited Lane NW, Olympia, WA 98502",
    website: "https://drwinterdentistry.com/",
    dateChecked: "December 25, 2026 (PT)",
    pagesChecked: [
      "Homepage",
      "Make an Appointment",
      "Patient Forms",
      "Insurance and Payment Options",
      "Contact",
    ],
    opening:
      "This is a free working mini-diagnostic prepared from the public website pages of Westside Dental by Forrest A. Rogers of Indescribable Peace Creations.",
    observations: [
      {
        text: "The Patient Forms page offers downloadable PDFs: New Patient Dental History Form and New Patient Medical History Form. Both returned HTTP 200 and opened as PDF files on December 25, 2026.",
      },
      {
        text: 'The Insurance Information page says the office works with many carriers and shows logos labeled Aetna, CIGNA, Delta Dental, Guardian, MetLife, Regence, and United Concordia. It also says: "To see if we work with your insurance carrier or dental plan, please call our office for assistance."',
      },
      {
        text: 'The Request Appointment page has a form. It says: "Please take a moment to fill out the form below and a member of our staff will be in touch with you shortly to schedule your appointment." Appointment requests are not limited to a phone call.',
      },
      {
        text: 'The header shows both "Request Appointment" and the office phone number.',
      },
      {
        text: "There is no FAQ link in the navigation. The /faq/ address returned 404. No chat helper was found.",
      },
    ],
    whyItMatters:
      "First-visit forms are already available as downloads, and appointment requests can be started with the form on the request page. Insurance questions about a specific carrier are sent to a phone call. A staff guide could put the blank first-visit forms, the published insurance list, and the note that coverage questions are confirmed by the office in one place. It would not give dental advice.",
    recommendedTierIds: ["starter"],
    recommendedNote: "Recommended for this office: Starter Readiness Audit, $250.",
    recommendedAudit:
      "Admin only: first-visit forms and insurance questions that the site sends to the phone. The appointment request form is already in place. Patient records stay out of AI tools.",
    pilotTitle: "Staff guide for first-visit forms and insurance questions",
    pilotBody:
      "Covers which blank forms to point patients to, how appointment requests arrive (the request form, then staff follow-up, or the phone), and the published insurance list, with a note that coverage questions are confirmed by the office. Not a public chatbot.",
    feedbackAreas: [
      "Which blank first-visit forms to point patients to",
      "How appointment requests arrive: the request form, then staff follow-up, or the phone",
      "The published insurance list",
      "Coverage questions confirmed by the office",
    ],
    notClaiming: [
      "We are not claiming appointment requests can only be made by phone, that forms are missing, or that the fax number on the site is a second office phone. The request page has a form.",
      "No hours-saved estimate.",
    ],
    dataBoundary: [
      ADMIN_BOUNDARY,
      "Patient records stay out of AI tools.",
      "No dental advice. Not a public chatbot.",
    ],
  },
];

export const ROUTES = ["/", ...BUSINESSES.map((business) => `/${business.slug}`)];

export function getBusinessBySlug(slug: string): Business | undefined {
  return BUSINESSES.find((business) => business.slug === slug);
}

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}
