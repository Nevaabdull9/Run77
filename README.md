# Runs

A mobile app that gets people playing pickup basketball again by making every game count: scan your opponent, play, both report the result, and climb the rankings.

Built with React Native, Expo and Supabase.

## Getting started

You need Node 22 (see `.nvmrc`) and npm.

```bash
npm install
npm start
```

Then open the app on a phone with a development build (see below), or press `w` to open it in a browser.

## Scripts

| Command             | What it does                                                           |
| ------------------- | ---------------------------------------------------------------------- |
| `npm start`         | Start the Expo dev server                                              |
| `npm run typecheck` | Check types with TypeScript                                            |
| `npm run lint`      | Lint with ESLint (`npm run lint:fix` to fix what it can)               |
| `npm run format`    | Format everything with Prettier (`npm run format:check` to only check) |
| `npm test`          | Run the tests with Jest                                                |

Every push and pull request runs the type check, linter, format check and tests in GitHub Actions.

## Development builds

Runs uses a development build instead of Expo Go. Builds run in the cloud with EAS, so no Mac is needed for iPhone builds.

```bash
npm install -g eas-cli
eas login
eas build --profile development --platform android
eas build --profile development --platform ios
```

| Profile       | Used for                           |
| ------------- | ---------------------------------- |
| `development` | Day-to-day work on your own phones |
| `preview`     | Builds to share with testers       |
| `production`  | App Store and Google Play releases |

## Project layout

| Path               | What's there                                                                                 |
| ------------------ | -------------------------------------------------------------------------------------------- |
| `src/app`          | Screens and navigation (Expo Router)                                                         |
| `src/__tests__`    | Tests                                                                                        |
| `docs`             | Build guide and decision log                                                                 |
| `design/prototype` | The clickable prototype's screen files, the reference for every color, size and line of copy |
