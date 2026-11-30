# Clocktos direct enquiries — 30 November 2026

## Configuration and scope

The user subsequently supplied a dedicated Clocktos workspace key (`d98f2997-c371-4e22-913c-92e3261101ce`), replacing the shared V Campus key. Both Clocktos forms use this centralized key. The live acceptance results below apply to the previous key; acceptance and inbox delivery with the dedicated key have not yet been verified.

`src/lib/demo-request.ts` centralizes the public Web3Forms access key, HTTPS endpoint, 20-second timeout and expected recipient (`mohasina@voicedots.io`). Actual recipient routing is owned by the key's Web3Forms configuration, as confirmed by the user; the browser does not set or override a recipient. No SMTP credentials are used.

The site has two form surfaces, `/contact` and `/request-demo`, sharing `DemoRequestForm`. There is no third standalone enquiry form. Their subjects are `Clocktos website — Contact enquiry` and `Clocktos website — Demo request`. Every existing field, multiple selected interests, the acknowledgement and the visitor's reply-to address are included. Existing direct-email (`mohasina@voicedots.ai`) and WhatsApp links are deliberately unchanged.

Submission uses asynchronous JSON POST. There is no form mailto, email-app launch or success redirect. The native field constraints remain. A synchronous in-flight guard and disabled Sending button prevent concurrent submissions. Web3Forms' hidden `botcheck` checkbox is excluded from keyboard navigation. Success requires HTTP success and JSON `success === true`. Rejection, invalid JSON, timeout and network errors retain all entries and permit retry. No automatic retries are made because a lost response may follow provider acceptance.

## Verification

- Automated tests cover both branded payloads, all fields, multiple interests, encoding, reply-to, honeypot blocking, missing required fields, HTTP rejection, JSON false/missing/non-boolean success, invalid JSON, network failure, timeout, retained data, concurrent-submit prevention and retry.
- Local Contact and Demo forms each sent exactly one live submission marked `TEST ONLY — no follow-up required`, using `test@example.com` as the synthetic reply-to address. Both returned HTTP 200 and JSON `success: true`. The provider response echoed the correct form-specific Clocktos subject and fields. Inbox receipt has **not** been independently confirmed.
- Keyboard submission reached the submit control and activated with Enter. Sending and disabled states were observed. Required controls remained invalid before entry. The honeypot is hidden; success uses a polite status region and errors use an alert.
- Browser-only intercepted rejection and simulated disconnection did not send additional provider emails. Both preserved the entered institution and enabled retry. Interception and viewport overrides were cleared afterward.
- At 480px, the form had no page-width overflow and measured inputs/selects were 44px high. Desktop rendering retained the existing form design. These are browser checks, not physical-device testing.

No deployment or GitHub push is part of this task. CMS and final launch/publishing work remain separate.

References: [Web3Forms API](https://docs.web3forms.com/getting-started/api-reference), [honeypot](https://docs.web3forms.com/getting-started/customizations/spam-protection/spam-protection), [reply-to](https://docs.web3forms.com/getting-started/customizations/custom-reply-to).

Production build passed with all 96 generated outputs and TypeScript checks. The full regression suite passed all 24 tests. Full-site lint and the final scoped lint check both passed. `git diff --check` passed.
