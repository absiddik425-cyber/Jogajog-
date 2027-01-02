# JOGAJOG যোগাযোগ — Social

This is the separate social-network app branch: `jogajog-social-v2`.
The original JOGAJOG communication app remains on `main` and is not modified by this branch.

## Current stage
- Responsive social-network app for Android and desktop web, built with HTML/CSS/JavaScript modules and Firebase.
- Firebase Authentication and Firestore-backed social modules are wired for profiles, online posts, stories, reactions, comments, follows, notifications, reels and inbox features.
- Bangladesh-inspired red/green brand identity and JOGAJOG যোগাযোগ two-line wordmark.
- The Owner Admin verified-badge feature is being added on the separate feature branch. Admin-free grants, expiry, revocation and audit history are included in the code; payment collection is intentionally deferred to a later update.
- Firebase Firestore rules and Cloud Functions must be deployed to the project before the new badge controls become active. A successful Android build alone does not deploy backend services.

## Backend setup required before real launch
Create a NEW Firebase project exclusively for JOGAJOG Social. Do not use the original JOGAJOG Messenger Firebase project. Add a Firebase Web App and replace the placeholder values in `js/config.js`. Then implement Firebase Authentication, Firestore security rules, Storage rules, and server-backed social features. Until then this branch intentionally has no connection to the first app's Firebase data.

## Build
`npm install`
`npm run stage:web`
`npx cap add android`
`npx cap sync android`
`cd android && ./gradlew assembleDebug`
