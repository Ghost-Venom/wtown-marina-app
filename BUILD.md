# Building install files (.apk / .ipa)

This is a **managed Expo** app, so there are no `android/` or `ios/` native folders and no
binaries in the repo. Install files are produced by **EAS Build** (Expo's cloud service). You
can't build iOS on Windows locally — EAS handles it in the cloud.

## One-time setup
```bash
npm install -g eas-cli
eas login                 # free Expo account
eas init                  # links this project, writes projectId into app.json
```

## Android — installable .apk (demo)
```bash
eas build -p android --profile preview
```
Produces a downloadable **.apk** you can sideload on any Android phone (enable "install from
unknown sources"). This is the easiest demo install file — no store, no paid account.

## iOS — .ipa (demo)
iOS device installs require a **paid Apple Developer account ($99/yr)**; Apple has no
free sideloading path for a distributable `.ipa`.
```bash
eas build -p ios --profile preview     # simulator build (.app, runs in Xcode Simulator on a Mac)
eas build -p ios --profile production   # real .ipa — prompts for Apple Developer credentials
```
Fastest way to demo on an iPhone **without** an Apple account: install **Expo Go** from the App
Store and run `npx expo start` (scan the QR). That's dev mode, not an installed app.

## Store submission (later)
```bash
eas build -p android --profile production   # .aab for Play Store
eas submit -p android
eas submit -p ios
```

## Why not local?
- iOS builds require macOS + Xcode. This project was created on Windows.
- Android local builds need the Android SDK + JDK 17 and `npx expo prebuild`. Not set up here.
- EAS cloud build sidesteps both and is the supported managed-workflow path.
