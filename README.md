# The Swayze

An Expo Router + React Native + TypeScript starter with five tabs, a separate **Ask The Swayze** screen, and automatic light/dark appearance. All screens intentionally contain placeholder content. No backend, Supabase, or OpenAI integration is included.

## Run on Windows with Expo Go

Install [Node.js LTS](https://nodejs.org/) and Expo Go on your Android or iOS device. Then open PowerShell in this repository and run:

```powershell
npm install
npm run typecheck
npx expo start
```

Scan the QR code with Expo Go (Android) or the iPhone Camera app. The computer and phone should normally be on the same Wi-Fi network. If local networking blocks discovery, use:

```powershell
npx expo start --tunnel
```

Press `a` in the Expo terminal to open an installed Android emulator. Expo Go for iOS requires a physical iPhone when developing on Windows; the iOS Simulator only runs on macOS.

## Other commands

```powershell
npm run android
npm run web
npm run typecheck
```
