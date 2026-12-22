# BLOCKORIA — mobile release

## Current state
The game is currently a browser/PWA project. The Capacitor project configuration and reproducible web-asset build are now included so the same game can be packaged for Android and iOS.

## Local build prerequisites
- Node.js 22 or later and npm
- Android Studio + Android SDK for Android
- macOS + Xcode for iOS (iOS builds cannot be produced on Windows/Linux)

## Prepare the web bundle
```sh
npm install
npm run build
```

## Generate native projects
```sh
npx cap add android
npx cap add ios
npm run cap:sync
```

The native platform folders are generated locally and are intentionally excluded from Git. Android signing and Apple signing/provisioning are required before store submission.

## Advertising
The AdMob Capacitor bridge package is included. Real ads must not be requested until:
1. The publisher creates the BLOCKORIA app in Google AdMob.
2. Android and iOS AdMob application IDs are added to their native platform configuration.
3. Banner and rewarded ad unit IDs are created and configured.
4. Consent/privacy flows and store privacy disclosures are completed.
5. Test ad units are used during development; production ads are enabled only for a reviewed release.

No live ad IDs are embedded in this repository yet. Do not use production ads during testing.

## Store release gates
- Final app name, package/bundle identifier and store listing assets confirmed.
- Test on real Android and iPhone devices.
- Privacy policy URL and accurate data-safety/app-privacy declarations.
- App Store Connect and Google Play developer accounts.
- Android upload key and Apple signing/provisioning.
- Store review approval.

A successful web build is not the same as a signed store-ready APK/AAB or iOS archive.
