# The Swayze

An Expo Router + React Native + TypeScript starter with five tabs, a separate **Ask The Swayze** screen, and automatic light/dark appearance. All screens intentionally contain placeholder content. No backend, Supabase, or OpenAI integration is included.

## Open the app on an iPhone from Windows with Expo Go

### Prerequisites

Install the following before opening PowerShell:

1. [Git for Windows](https://git-scm.com/download/win).
2. The current [Node.js LTS](https://nodejs.org/) release (which includes npm).
3. [Expo Go](https://apps.apple.com/app/expo-go/id982107779) from the App Store on the iPhone.

The iOS Simulator is not available on Windows, so these steps use a physical iPhone.

### Clone and install

Open **PowerShell** and run these commands exactly:

```powershell
git clone https://github.com/wallychasslinger-alt/The-Swayze.git
cd The-Swayze
npm install
```

### Start and open the app

1. Connect the Windows computer and iPhone to the same Wi-Fi network.
2. In the same PowerShell window, start Expo:

   ```powershell
   npx expo start
   ```

3. Wait for the terminal to display a QR code.
4. Open the iPhone **Camera** app, point it at the QR code, and tap the **Open in Expo Go** notification. If the Camera app does not recognize it, open Expo Go and use its QR-code scanner instead.
5. Keep PowerShell running while using the app. Press `Ctrl+C` there when you want to stop Expo.

If the phone cannot connect over the local network, stop Expo with `Ctrl+C`, then start a tunnel and scan the new QR code:

```powershell
npx expo start --tunnel
```

The first tunnel start may ask to install an Expo tunnel dependency; answer `Y` and let npm finish. A restrictive firewall, VPN, or corporate network can still block either connection mode.

## Validation and other commands

Run the TypeScript check after installing dependencies:

```powershell
npm run typecheck
```

Other available development commands are:

```powershell
npm run android
npm run ios
npm run web
```

`npm run ios` requires macOS with the iOS Simulator and is not supported on Windows. On Windows, use the `npx expo start` workflow above for an iPhone.
