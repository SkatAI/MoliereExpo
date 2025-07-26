# Molière Mobile App

A React Native/Expo app for exploring Molière's theatrical works.

## Prerequisites

- Node.js
- Expo CLI
- SQLite database file (`moliere.db`) in the project root

## Installation

```bash
npm install
```

## Usage

```bash
npm start
```

This will start the Expo development server. Use the Expo app on your device or an emulator to run the app.

## Database

The app reads directly from a local SQLite database (`moliere.db`) containing:

- Plays metadata
- Characters information
- Scenes data
- Verses with original and modern French text

## Architecture

- **Frontend**: React Native with Expo
- **Database**: SQLite with expo-sqlite
- **Styling**: React Native Paper

## devices

```bash
xcrun simctl list devices
xcrun simctl create "iPhone 16 Pro Max" "com.apple.CoreSimulator.SimDeviceType.iPhone-16-Pro-Max"
# iphone 16 pro max
npx expo run:ios --device 3AB7474C-30AA-44F0-AB57-C9525D655CE5
# iphone 12
npx expo run:ios --device 7BCD724F-6A81-4A05-931F-ACED07C18A81
```
