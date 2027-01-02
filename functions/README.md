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


## Verified badge functions (Admin-free grant phase)

This release adds these callable endpoints in asia-south1:

- grantVerifiedBadge: only the verified Owner Admin can grant a green, yellow, or red badge, set an optional expiry, or change an existing badge's color.
- revokeVerifiedBadge: only the Owner Admin can revoke an active badge.
- listVerifiedBadges: Owner Admin-only current recipient list.
- listVerifiedBadgeAudit: Owner Admin-only grant/change/revoke audit history.

Admin grants are stored with grantType = "admin_free" and paymentStatus = "not_applicable". No charge, payment record, gateway call, auto-renewal, or amount deduction is created. The client cannot write badge or audit documents; only these trusted Admin SDK functions can do so.

### Deploying the Admin-free badge phase

Cloud Functions deployment requires the Firebase project to use the Blaze billing plan. This is a Firebase hosting/backend requirement, not a payment gateway setup. Do not deploy until the project owner has approved the billing plan.

From the repository root, after Firebase CLI is authenticated to project jogajog-social-b54fe:

    firebase deploy --only firestore:rules
    firebase deploy --only functions:claimInitialAdmin,functions:grantVerifiedBadge,functions:revokeVerifiedBadge,functions:listVerifiedBadges,functions:listVerifiedBadgeAudit

The app uses Firebase Functions region asia-south1. After deployment, test the Owner Admin account and badge grant/revoke flow with a test account before public use. Payment gateway integration is deliberately deferred to a later release; these functions do not collect money.
