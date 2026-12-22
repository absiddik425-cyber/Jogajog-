# Jogajog (যোগাযোগ)
WhatsApp-inspired chat and calling PWA. Vanilla HTML/CSS/JS (ES modules), Firebase (Auth, Firestore, Storage), WebRTC. English + বাংলা.

## 1. Firebase setup
1. Create a project at https://console.firebase.google.com and add a **Web app**.
2. Paste its config into `js/config.js` (no secrets are stored here; Firebase web config is public by design, access is enforced by the rules).
3. Authentication > Sign-in method > enable **Phone**. Add test numbers while developing. Authentication > Settings > Authorized domains: add `localhost` and your hosting domain.
4. Create **Firestore** and **Storage**.
5. Deploy rules: `npm i -g firebase-tools && firebase login && firebase use --add && firebase deploy --only firestore:rules,storage`
6. Calls need a TURN server on strict networks: add one to `ICE` in `js/config.js`.

## 2. Run locally
Camera, microphone and service workers need `localhost` or HTTPS:
`npx serve .` (or `python3 -m http.server 8080`) then open http://localhost:8080

## 3. Deploy
`firebase deploy --only hosting` (uses `firebase.json`; serves the project root over HTTPS). Any static HTTPS host also works.
On Android Chrome: menu > Install app (or the Install button in Settings).

## Structure
`index.html`, `manifest.json`, `service-worker.js`, `offline.html`, `css/` (style, responsive), `js/` (app, auth, chat, webrtc, status, language, firebase, config), `firebase/` (rules), `assets/`.

## Data model
`users`, `conversations/{uidA_uidB}` (+ `messages` subcollection), `calls` (+ candidate subcollections; also serves as call history), `status`.

## Known limitations (not implemented)
Group chat, message forwarding, block/report, speaker toggle, status audience privacy (all signed-in users can see statuses), push notifications when the app is closed (FCM needs a Cloud Function), "delivered" ticks (only sent/seen), end-to-end encryption (NOT implemented; protection is transport encryption plus security rules), server-side presence (online state is best-effort), message timestamps are client-set. Signed-in users can look up other users by phone number.