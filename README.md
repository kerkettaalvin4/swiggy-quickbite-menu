# Swiggy QuickBite Menu

A beginner-friendly React Native internship project built with Expo and TypeScript. It demonstrates restaurant and dish browsing, search and filters, favourites, a local cart, and bill calculations. It does not place real orders.

## Features

- Browse 8 sample restaurants with 6 dishes each.
- Search restaurant and dish names with a 300 ms debounce.
- Combine search with Veg, Non-Veg and 4.0+ rating filters.
- Open restaurant menus and dish detail screens.
- Add dishes to a single-restaurant cart and change quantities up to 10 per dish.
- View item total, delivery fee, GST and total to pay.
- Save and remove restaurant favourites.
- Restore cart and favourites from AsyncStorage.

## Requirements

- Node.js 24 or newer
- npm
- Expo Go on a phone, or an Android emulator

## Run the app

```bash
npm install
npm start
```

Scan the QR code in Expo Go, or press `a` in the terminal to open an Android emulator.

## Run bill tests

```bash
npm run test:bill
```

The bill tests cover an empty cart, both delivery fee thresholds, free delivery at ₹499, and GST rounding.

## Project structure

```text
src/
  components/  Shared restaurant, dish and cart controls
  data/        Bundled menu JSON and typed data loader
  hooks/       Small reusable hooks
  navigation/  Bottom tabs and Home navigation stack
  screens/     Home, menu, dish details, favourites and cart
  state/       Cart and favourites contexts, reducer and storage helpers
  types/       Restaurant and dish TypeScript interfaces
  utils/       Bill calculation and tests
assets/        Expo app icons and splash artwork
```

## Notes

- Prices are stored as integer paise. `calculateBill` is the pure function used for delivery fee, GST and total calculations.
- Restaurant and dish records are bundled in `src/data/menu.json`.
- Food photos use remote image URLs, so images need a network connection.
- Cart and favourite storage keys are `quickbite.cart.v1` and `quickbite.favourites.v1`.
- The app is a local learning project. It has no backend, login, payment flow or order placement.
