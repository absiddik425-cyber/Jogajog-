# JOGAJOG যোগাযোগ — Second App

This branch is the independent second Android app line.

## Separation from the original app
- Original app remains on `main` and is not modified by this branch.
- Android application ID: `com.absiddik425.jogajog.social`
- Display name: `JOGAJOG যোগাযোগ`
- This branch produces a separate Android APK artifact: `Jogajog-social-v2-debug-apk`.

## Backend setup still required
Before distributing or using this second app with real accounts, create a separate Firebase project for it and replace the Firebase web configuration in `js/config.js`. Then enable the required Authentication providers, Firestore, and Storage, and publish the second app's own security rules. Do not reuse the original app's Firebase project if the two apps must have separate accounts and data.

## Build
GitHub Actions builds this branch on each push. The APK artifact is named `Jogajog-social-v2-debug-apk`.
