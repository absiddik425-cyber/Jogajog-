# JOGAJOG Translation Function

This folder contains the server-side translation endpoint. It is not active until the required Google Cloud/Firebase setup is completed and the function is deployed.

## Safety limits in code

- Firebase Authentication is required.
- The endpoint allowlist includes the app's 19 language codes: bn, en, zh-CN, ur, hi, ar, fr, es, pt, de, ru, ja, ko, it, tr, id, sw, nl, and fa.
- One text is limited to 5,000 Unicode code points per request.
- Monthly project-wide reservation limit: 500,000 source characters.
- Daily project-wide safety limit: 25,000 source characters.
- Per-account request limit: 8 requests per minute.
- At most two function instances are configured.
- Translation cache is keyed by source language, target language, and a SHA-256 hash of the source text.
- Cache hits do not consume the translation-character quota.
- Firestore client access to the internal translation collections is denied by the existing default-deny rule. The function uses the Admin SDK.

The monthly and daily counters are reserved transactionally before calling Google. If the provider fails, the reservation is refunded. If Google succeeds but cache storage fails, the reservation is retained so a billed translation cannot escape the quota counter.

## Required setup before deployment

1. Upgrade the Firebase project to the Blaze plan. Cloud Functions deployment requires billing to be enabled; do not deploy until the account owner approves this.
2. Enable the Cloud Translation API in project `jogajog-social-b54fe`.
3. Grant the Cloud Functions runtime service account the `Cloud Translation API User` role.
4. Configure Firebase App Check for the web app and Android app. Then change `enforceAppCheck: false` to `true` in `index.js` before public use.
5. Connect the app UI to the callable function and test with a small controlled quota before enabling translation for users.

## Deploy after setup

From the repository root:

```bash
npm --prefix functions install
firebase deploy --only functions:translateText
```

Do not deploy the function before billing, API access, runtime permissions, and App Check are ready. A Cloud Billing budget alert is not itself a hard spending cap; the transactional application quota is the hard character limit for calls made through this endpoint.
