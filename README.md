# Briqwise financieringscheck

Interactive lead magnet for ondernemers (debtors) on `briqwise.com/lenen/financieringscheck`. The debtor version of the broker [dossier-check](https://github.com/steffzuid/briqwise-dossier-check): same engine, rules and HubSpot properties, rewritten for an entrepreneur who borrows against their own property. Runs in Webflow, loads its code and rules from this repo through jsDelivr, and submits to HubSpot through the Forms API v3.

```
src/app.js        logic, e-mail validation, URL prefill, HubSpot connector
src/ui.html       markup + CSS (bundled into the script at build time)
rules.json        business rules, form GUIDs, e-mail settings (fetched at runtime)
dist/             built files served by jsDelivr (commit these)
test/             Playwright end-to-end test + Webflow-like fixture
```

## What differs from the broker dossier-check

| | Dossier-check (brokers) | Financieringscheck (ondernemers) |
| --- | --- | --- |
| Copy | "je klant", "case", "dossier" | "je pand", "aanvraag", "stukken" |
| Contact Type sent | `Intermediair` | `Debtor` |
| End of the check | report by e-mail, then optionally submit the case | no report: the application form right away (name, e-mail, phone, company name optional, property address). Documents go to Rients by e-mail (reply to the confirmation or the mail button) |
| Free-mail addresses (Gmail, Hotmail, Ziggo) | blocked | allowed. Disposable, junk and non-existent domains stay blocked |
| Intermediairsregeling | shown live and in the report | removed |
| Amounts | sliders | slider plus a typed amount field (exact amounts like € 878.000) |
| Term | up to 240 months with rate surcharges | up to 60 months, no surcharges |
| Applicant | BV/NV, eenmanszaak/vof, privé (box 3) | onderneming, privé (box 3) |
| Bijzonderheden | 8 chips that make the case maatwerk | free text, passed to Rients, does not change the outcome |
| Bank declined? | asked | not asked |
| Urgency | slider | single select (required) |
| Company object | office, with postcode for owner routing | the borrower's business, only when a name is given |
| Submit request | client consent checkbox required | no consent checkbox (they share their own data) |
| Request outside the rules (LTV > 75%, amount below € 100.000 or above € 5 mln) | maatwerk | blocked on step 1 with an error message |
| Maatwerk (privé without the box 3 criteria) | report + accountmanager | same application form; Rients contacts them |
| URL prefill | no | yes, see below |
| dataLayer event | `dossier_check` | `financieringscheck` |

## Webflow

Embed element where the tool should appear:

```html
<div id="bw-dc"></div>
```

Page settings → Custom code → Before `</body>`:

```html
<script src="https://cdn.jsdelivr.net/gh/steffzuid/briqwise-dossier-check-debtors@1.1.4/dist/financieringscheck.min.js"
        data-rules="https://cdn.jsdelivr.net/gh/steffzuid/briqwise-dossier-check-debtors@main/rules.json"
        data-cookieconsent="ignore" defer></script>
```

- The script is pinned to a release tag, so a code change never goes live by accident.
- `rules.json` comes from `main`, so rule changes need no Webflow publish.
- `data-cookieconsent="ignore"` stops Cookiebot auto-blocking from holding the script back. The script sets no cookies itself.
- If `rules.json` cannot be loaded within 2.5 seconds, the tool runs on the rules built into the script (the `rules.json` of that release).
- Do not place the broker dossier-check and the financieringscheck on the same page: both mount on `#bw-dc`.

## Prefill from the URL

Links from e-mails (for example the reactivation flow for rejected debtor leads) can fill in what Briqwise already knows. The tool then shows "We hebben je gegevens van eerder alvast ingevuld. Klopt het nog?".

```
/lenen/financieringscheck/start?waarde=800000&bedrag=500000&looptijd=60&doel=herfin&type=winkel
```

| Parameter | Value |
| --- | --- |
| `waarde` | property value in euros |
| `bedrag` | loan amount in euros (out-of-range amounts are shown with the step 1 error) |
| `looptijd` | term in months, snaps to the nearest option in `loan.termOptionsMonths` |
| `doel` | `aankoop`, `herfin`, `verbouw`, `project`, `bedrijf` |
| `type` | `bedrijfsruimte`, `combi`, `woning`, `winkel`, `recreatie`, `grond` |

In a HubSpot e-mail, build the link with personalization tokens, e.g. `?waarde={{ contact.appraisal_value }}&bedrag={{ contact.desired_loan_amount }}`. Empty or invalid values are ignored. The values end up in the page URL (analytics, browser history); keep that in mind before adding more personal fields.

The `generate_lead` (on submitting the application) and `view` dataLayer events carry `dc_prefilled: 1` when the tool was prefilled, so reactivation traffic can be separated in GA4.

## Measurement (dataLayer)

Every event is pushed as `{ event: 'financieringscheck', dc_action: … }` plus the fields below.

| `dc_action` | When | Extra fields |
| --- | --- | --- |
| `view` | Tool loaded | `dc_prefilled: 1` from an e-mail link |
| `step` | Step 1-3 or the outcome shown | `dc_step` (1-4) |
| `limit_block` | Step 1 blocked for 1.5 s (once per reason per page view) | `dc_reason`: `ltv_high`, `amount_low`, `amount_high`; `dc_ltv`, `dc_amount` |
| `knockout` | A knock-out answer chosen (once per reason) | `dc_reason`: `branche`, `opstal`, `consument` |
| `outcome` | "Bekijk uitkomst" | `dc_outcome`, `dc_ltv`, `dc_amount` |
| `form_start` | First focus in the application form (once) | `dc_reason: case`, `dc_outcome` |
| `form_error` | Validation message in the form | `dc_form`, `dc_error` |
| `case_submit`, `generate_lead` | Application submitted | `dc_outcome`, `dc_amount`, `dc_prefilled` |
| `meeting_click` | "Plan een call" | `dc_via` |
| `docs_mail` | A way to send the documents used on the confirmation screen | `dc_via`: `mailto`, `copy`, `gmail`, `outlook` |

## Changing rules (no developer needed)

1. Edit `rules.json` on GitHub and commit to `main`.
2. Purge the cache: open `https://purge.jsdelivr.net/gh/steffzuid/briqwise-dossier-check-debtors@main/rules.json`. Without a purge, jsDelivr serves the old file for up to 12 hours.
3. Check on the live page: the root element gets `data-dc-rules="remote"` when the file loaded.

| Key | Meaning |
| --- | --- |
| `hubspot.forms.caseSubmit` | Form GUID of "Financieringscheck \| Aanvraag indienen" (`1829b129-…`). While it contains `REPLACE`, nothing is sent (dry run). `forms.report` is no longer used since 1.1.0. |
| `hubspot.loanDurationUnit` | `months` or `years`: unit of `loan_duration_imp` on the Loan. |
| `ui.meetingModalMinWidth` | From this screen width (768px) "Plan een call" opens the meeting page in the tool's own pop-up; below it, it opens the page itself. |
| `ui.meetingUrl`, `ui.phone` | "Plan een call" link and phone number in error messages. |
| `ui.contactName`, `ui.contactEmail` | Who the documents go to (first name in the copy, e-mail in the mail button). |
| `email.blockFreeMail` | `false` for ondernemers. Set to `true` to require a business address. |
| `email.mxCheck`, `email.extraBlockedDomains` | Domain check and extra blocked domains. |
| `loan.termOptionsMonths` | The terms the slider offers, in months. Keep in sync with the `dc_term_months` dropdown in HubSpot. |
| `loan.*` | Min/max amount, LTV cap (0.75), LTV above which the rate goes up (0.70), sweetspot bands. |
| `repayment.*` | Interest-only up to 50% LTV, the rest linear over 10 years; up to 24 months interest-only up to 70% LTV. |
| `costs.*`, `rate.*` | Fees and the indicative rate band (6,5–8,0% since 9 Dec 2026, per Guus; it fluctuates, so update it here). `rate.termSurcharges` is empty. |

## HubSpot setup (once)

`scripts/hubspot-setup.mjs` reuses the dossier-check contact properties (group "Dossier-check") and creates any that are missing, then creates the forms "Financieringscheck | Rapport" and "Financieringscheck | Aanvraag indienen" with every field the tool sends. The forms have HubSpot's free-mail block list switched off. It prints the two form GUIDs for `rules.json`.

```bash
HUBSPOT_TOKEN=pat-eu1-... node scripts/hubspot-setup.mjs --dry   # shows what it would do
HUBSPOT_TOKEN=pat-eu1-... node scripts/hubspot-setup.mjs         # does it
```

Private app scopes: `crm.schemas.contacts.read`, `crm.schemas.contacts.write`, `crm.schemas.custom.read`, `forms`. Never commit the token. The script is safe to re-run.

Both tools write the same `dc_*` properties. Filter on `contact_type` (or the form) to separate brokers from ondernemers in reports and workflows.

### Forms, e-mails and workflows (created 18 Nov 2026)

| What | HubSpot |
| --- | --- |
| Form "Financieringscheck \| Rapport" | `d9338ba5-0c0f-4d65-9689-2079b969948e` |
| Form "Financieringscheck \| Aanvraag indienen" | `1829b129-48e9-4939-b41c-584645933f02` |
| E-mail DEB-FC-01-RAPPORT-NL (from Rients) | content id `517781752020` |
| E-mail DEB-FC-02-AANVRAAG-ONTVANGEN-NL (from Rients) | content id `517781752023` |
| Workflow "Financieringscheck \| Rapport → Rients + e-mail" | `5388617957` |
| Workflow "Financieringscheck \| Aanvraag ingediend → Rients + e-mail" | `5388617958` |

Since 1.1.0 the tool only submits the Aanvraag form; the Rapport form, DEB-FC-01 and workflow 5388617957 are no longer used (switch the workflow off once 1.1.0 is live).

Both workflows: form submission (re-enrolment on) → wait 1 minute → no owner? set owner Rients Teernstra → send the e-mail. Contacts that already have an owner keep it; the e-mail always comes from Rients (fixed sender, signature and meeting link, no owner tokens). Publish both e-mails before switching the workflows on.

## Changing code

```bash
npm install
npm run build      # writes dist/
npm test           # needs: pip install playwright (Chromium)
```

Then bump `version` in `package.json`, rebuild, commit including `dist/`, and tag the release with the bare version number (`git tag 1.0.1`). Update the version in the Webflow script URL and publish.

Test on the live page without sending anything to HubSpot: add `?dc-dry=1` to the URL. Payloads are logged to the console.

## Notes

- The repo must be public: jsDelivr only serves public GitHub repositories. Everything in it is visible in the browser anyway; never commit private keys or tokens.
- The Google Maps key is the existing browser key from `/lenen/stap-1`. Make sure it is restricted to `*.briqwise.com` in Google Cloud.
