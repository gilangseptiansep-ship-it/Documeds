# DOCUMEDS — Integrated Quiz & Recall + Account Plan

## Integrated user experience
- Quiz Arena is embedded directly inside the dashboard page. The embedded Exam Center includes custom quiz filters, difficulty, number of questions, time limit, instant/end-of-test feedback, results, history, and a DOKI random question.
- Recall Cards is embedded directly inside the dashboard page. The embedded Recall Center includes track/unit/subsection/due filters, flashcards, Again/Hard/Good/Easy scheduling, history, and a DOKI random recall card.
- The embedded frame uses same-origin `postMessage` only to report its content height. It does not send user content to an external origin.
- The existing full-page Exam Center remains available through its direct link.

## Current limitations
- Question bank data is a pilot set and has `draft-review-needed` status. It must not be marketed as an official, validated, or representative national exam bank.
- Quiz history, recall scheduling, and progress remain in browser `localStorage`; they are not synchronized across devices or accounts.
- The 10 UKMPPD TO slots remain unavailable until each 150-question form has unique items, answer rationales, reliable references, blueprint review, and independent academic/clinical review.

## Registration recommendation
Do not force registration for reading public learning materials. Keep a guest mode. Add optional account registration only when the purpose is clear: synchronize progress, planner, bookmarks, notes, recall schedule, and exam history across devices.

Suggested minimum profile: verified email, display name or alias, and optional learning track (preclinical/clinical). Do not collect student IDs, phone numbers, dates of birth, medical histories, or other unnecessary data. Do not expose a named user's detailed activity to an administrator unless the user has been clearly informed of that processing and its purpose.

GitHub Pages serves static files and does not run server-side languages. A real account/database feature therefore needs a separate backend/authentication service (for example Supabase Auth + Postgres) or a server platform. Never put a privileged service-role/secret key in the public frontend. Use Row Level Security so a user can read/write only their own records.

Before account launch, publish a privacy notice that explains the data controller/contact, purposes, data categories, legal basis, recipients/processors, retention, security, and user rights. Obtain valid recorded consent where consent is the chosen legal basis. Provide a way to request access, correction, deletion, and withdrawal as applicable under Indonesia's UU No. 27 Tahun 2022 on Personal Data Protection. Have the final policy reviewed for the actual deployment and user population.
