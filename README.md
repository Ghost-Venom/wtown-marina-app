# Williamstown Marina — Mobile App

A simple Expo (React Native) app for [Williamstown Marina](https://www.wtownmarina.com) on
Williamstown Lake, Northern Kentucky. Guests can browse rentals, submit a booking **request**,
read updates/events, and get contact + directions.

## Screens
- **Home** — welcome, amenities, pinned notice, quick actions (call, directions).
- **Rentals** — pontoons & campsites with descriptions; tap to request.
- **Book** — booking request form. Submitting opens the phone's email app pre-filled to
  `wtownmarina@gmail.com` (no payment / no backend needed).
- **Updates** — announcements & events feed.
- **Info** — hours, contact, and Google Maps directions.

## Run it

Requires **Node 20+** (Expo SDK 54) and the **Expo Go** app on your phone (App Store / Play Store).

> If you use nvm-windows: `nvm install 20.19.4 && nvm use 20.19.4`. Node 18 will fail with
> `configs.toReversed is not a function`.

```bash
cd wtown-marina-app
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS). Or press `w` to open in a browser.

## Customize
All content lives in [`src/data.js`](src/data.js):
- `rentals` — names, descriptions, and **prices** (currently `"Call for rate"` — set real rates here).
- `updates` — the announcements feed.
- `hours`, `amenities`, and `marina` contact details.

Brand colors are in [`src/theme.js`](src/theme.js). The logo is `assets/logo.png`
(downloaded from the marina site).

## Notes / next steps
- Prices are placeholders — the rentals page loads them dynamically and they weren't scraped.
  Update `src/data.js` with current rates.
- Bookings are **requests via email**, per the chosen scope. A real availability calendar +
  payments would require a backend (e.g. Firebase or a small API).
- To ship to the App Store / Play Store later, use `eas build` (Expo Application Services).
