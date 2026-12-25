# JOGAJOG যোগাযোগ — Social

This is the separate social-network app branch: `jogajog-social-v2`.
The original JOGAJOG communication app remains on `main` and is not modified by this branch.

## Current stage
- Responsive social-network interface for Android and desktop web.
- Home feed, stories layout, post composer with local image/video preview, and navigation shells for friends, reels/videos, groups, pages, marketplace and events.
- Bangladesh-inspired red/green brand identity.
- Initial interface interactions are a local prototype only. Posts are not published to a server and accounts are not yet active.

## Backend setup required before real launch
Create a NEW Firebase project exclusively for JOGAJOG Social. Do not use the original JOGAJOG Messenger Firebase project. Add a Firebase Web App and replace the placeholder values in `js/config.js`. Then implement Firebase Authentication, Firestore security rules, Storage rules, and server-backed social features. Until then this branch intentionally has no connection to the first app's Firebase data.

## Build
`npm install`
`npm run stage:web`
`npx cap add android`
`npx cap sync android`
`cd android && ./gradlew assembleDebug`
