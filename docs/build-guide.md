# Runs — Build Guide: Stack, Backend, Security & Launch

Exported Dec 17, 2026.

## The short answer

Build Runs with **React Native + Expo** for the app and **Supabase** (a hosted Postgres database plus extras) for the backend. One codebase covers iPhone and Android, and you get login, a database that understands maps, live updates, file storage and server functions without running your own servers.

| Your question | Short answer |
| --- | --- |
| What makes a React app successful? | It opens fast, feels smooth, and works on the first try at the court. See "What makes it impressive." |
| Which backend? | Supabase. Postgres + PostGIS answers "courts near me"; Realtime powers live check-ins and Got Next queues. |
| Do I need cloud? | Yes, but rent it instead of building it. Supabase, Expo's build service (EAS) and Sentry are all cloud services you sign up for. |
| Load balancing and scaling? | Not something you build at launch. The managed services balance load for you. Scale work starts at tens of thousands of daily players, and it is mostly a bigger plan plus good indexes. |
| Security of user info? | The most common real-world leak is a misconfigured database, not a clever hacker. Lock every table, keep secrets off the phone, and treat location as sensitive. |
| Do I need to monitor logs? | Yes, from day one: Sentry for crashes on phones, Supabase logs for the backend, alerts on both. |

No app ships with zero vulnerabilities. Serious teams aim for zero *known* issues at launch, then keep scanning, patching and reviewing. The checklists below are that process.

## Game system: scan, play, report

Runs is built around ranked pickup games. Players scan each other in, play, and both sides report who won; a confirmed win is worth 3 points. Launch covers 1v1, 2v2, 3v3 and 5v5. The game of 21 and crews come later.

**1v1**

1. Every player has a QR code that refreshes every 30 seconds, plus a permanent 6-character code as a backup.
2. One player scans the other. The game starts only if both phones are inside the same court's boundary.
3. After the game, both players report the winner, with the score optional. Matching reports give the winner +3.

**Team games (2v2, 3v3, 5v5)**

1. A host starts a run at the court, and everyone scans the run's QR once.
2. For each game, the host taps players into Team A and Team B and picks a captain for each.
3. Both captains report. Matching reports give each player on the winning team +3.
4. Winners stay on: the next game keeps the winning team, with no rescanning.
5. Guests without the app can play but earn nothing. A game is ranked only if most of each team has accounts (at least 2 of 3, or 4 of 5).

**Disputes and cheating**

- Reports that don't match make the game disputed: no points for anyone, and nobody is blamed publicly.
- Each player's dispute rate is tracked privately. Above about 30%, ranked play is limited.
- Any player in a team game can flag the result within 15 minutes.
- If one side never reports, the other side's report stands after 24 hours.
- Ranked games against the same opponent or lineup are capped (for example 2 a day), and repeat matchups that week earn less. This stops win trading.
- Only real phones count: Apple App Attest and Google Play Integrity checks, and faked locations are rejected.

**Points and rating**

|  | Points | Rating |
| --- | --- | --- |
| Measures | Showing up and winning | Skill |
| How it moves | +3 per confirmed win; consider +1 per confirmed loss | Elo-style: beating a stronger player moves it more |
| Where it shows | Season leaderboards by court, city and overall | Tier badge (Bronze to Elite) and fair-opponent suggestions |
| Resets | Every season | Never; separate ratings for 1v1 and team games |

**Win streaks**

| Rule | Points |
| --- | --- |
| 3rd straight win | +1 bonus |
| 4th straight win | +2 bonus |
| 5th straight win and beyond | +3 bonus (a win is worth at most 6) |
| Beat someone on a streak of 3 or more | +2 streak-breaker bonus |

- Only confirmed ranked wins count. Beating the same opponent again doesn't extend a streak, so friends can't build streaks off each other.
- Each court shows its hottest active streak ("@ace\_s · 6 straight · break it for +2"), which gives players a reason to show up and challenge.

**Sign-up and log-in**

- Browse the lobby, courts and standings without an account. Sign-up starts at the first tap on Play.
- Order: age range (Apple's Declared Age Range on iPhone, a neutral question on Android) → Sign in with Apple, Google or an emailed code (no passwords) → unique handle, filtered for slurs → one-time phone check before ranked play, one ranked account per phone number, to stop spare-account farming.
- Camera and location permissions are asked the first time you scan, not at sign-up. Sessions stay logged in with tokens in secure storage.
- Avatars at launch, not photos: built avatars with styles unlocked by playing. Photos later for adults only, with automatic moderation.

**Courts**

- Seed courts from [OpenStreetMap](https://www.openstreetmap.org/) data, which is free to use with credit.
- Players can add a court only while standing at it. It stays unverified until 3 different players have played there.
- Private and home courts can host games but never appear on the map.
- Live counts come from players scanned into runs at that court, shown as ranges ("a few," "busy") rather than exact numbers.

## App structure and screens

The app has five tabs and a scanner one tap away from anywhere. Every screen below is in the prototype files in `design/prototype` (the v2 screens, drawn in dark mode).

| Tab | What's there |
| --- | --- |
| Play | Lobby: season rank and tier, Play 1v1, Team run, nearby courts with their hottest streak |
| Courts | Court list with filters (nearby, busy now, hot streaks, lights). A Map toggle stays "coming soon" until a city has enough games. Add a court only while standing at it. |
| Scan (center button) | Opens the camera to scan an opponent's or a run's QR, or type their 6-character code |
| Ranks | Season standings for your court, your city and everyone |
| Me | Avatar styles, record, win rate, current and best streak, recent games, player card, settings, account deletion |

**What a scan shows (same for everyone, any age):** handle, avatar, tier, season record, current streak, rank at that court, and your head-to-head record. Never a real name, age, phone number, other courts played, or dispute rate.

**Social rules at launch:** no messaging and no friend requests. Teens and adults can play each other and games count the same. Players under 18 never appear by name in live court streak callouts ("a player · 6 straight").

**Avatars, not photos:** initials on a chosen style (Mint, Ocean, Night at launch). More styles unlock by playing: Gold at Gold tier, Flame after 5 straight wins. Photos may come later for adults only, with automatic moderation.

**Look:** dark mode "Night Court" (black #0A0F0D, green #2BE38A, blue #4DA3FF) and light mode "Daylight" (white, green #1DBF73, blue #2563EB). Unbounded for headings and numbers, Inter for body text.

## Front end: React Native with Expo

Runs needs **React Native**, not plain React. React builds websites; React Native uses the same language and ideas to draw real iPhone and Android screens from one TypeScript codebase. **Expo** is the toolkit most teams use on top of it.

Start on the newest Expo SDK. [Expo SDK 58](https://expo.dev/changelog/sdk-58.md) shipped October 15, 2026, built for iOS 27 and React Native 0.88. React Native's New Architecture is now the normal path, not an experiment ([React Native 0.85 release coverage](https://dev.to/davekurian/react-native-ecosystem-advances-with-expo-sdk-56-and-react-192-updates-in-2026-3df5)).

| Need | Use | Why it matters for Runs |
| --- | --- | --- |
| Language | TypeScript | Catches bugs before players find them. |
| Screens and links | Expo Router | Invite links that open straight to a run or a court. |
| Court map | react-native-maps, or Mapbox for a custom MyPark-style map | The map is the home screen. A styled map is a big part of the game feel. |
| Location | expo-location | GPS check-ins within about 100 m of a court. |
| Animations | Reanimated + Gesture Handler | Rep bars filling, badge unlocks, turf flips. This is where the 2K feeling lives. |
| Server data | TanStack Query | Caching, retries, and an instant map on reopen. |
| Push alerts | expo-notifications | "Your court is popping," "You got next," "Your park is losing turf." |
| Login tokens | expo-secure-store | Keeps session tokens in the phone's Keychain or Keystore, never plain storage. |
| Builds and releases | EAS Build, EAS Submit, EAS Update | Cloud builds for iOS without owning a Mac, store uploads, and instant bug-fix updates. |

You're on Windows, so EAS Build matters: Apple normally requires a Mac to build iPhone apps, and EAS does that build in the cloud for you.

## Backend: Supabase

Pick Supabase because Runs' data is relational and geographic: players belong to crews, crews hold courts, courts have check-ins, games and seasons. That is what a SQL database is built for, and Postgres adds map queries through PostGIS.

|  | Supabase | Firebase |
| --- | --- | --- |
| Database | Postgres: tables and relations | Firestore: documents |
| "Courts near me" | PostGIS, an extension you switch on ([docs](https://supabase.com/docs/guides/database/extensions/postgis)) | Needs a geohash workaround |
| Live features | Realtime with Broadcast, Presence and Postgres Changes ([docs](https://supabase.com/docs/guides/realtime.md)) | Real-time listeners; still the leader for offline sync |
| Works offline | You add caching yourself | Built in |
| Leaderboards and turf math | Plain SQL queries and views | Usually extra Cloud Functions |
| Lock-in | Open source; Postgres moves anywhere | Google only |

Firebase is the better pick for apps that must work fully offline ([comparison](https://www.rapidevelopers.com/vs/supabase-vs-firebase)). Runs mostly needs to be online to see live courts, so cache the map and queue a check-in when signal drops.

**How the Runs features map onto Supabase**

- **Player codes:** an Edge Function issues a signed QR token that expires after 30 seconds, plus a permanent 6-character code per player.
- **Scanning in:** an Edge Function checks both phones' locations against the court boundary (PostGIS) and the device checks (App Attest, Play Integrity) before a game or run starts.
- **Runs and games:** a run is a session at a court; each game records Team A, Team B and the captains. Realtime keeps the host's team builder and everyone's screens in sync.
- **Results:** each side writes a report; a database function compares them, then confirms, disputes or waits out the 24-hour window. The phone never writes points.
- **Points and ratings:** a `points_ledger` (one row per point change) and a `ratings` table per format, both written only by server functions.
- **Live counts:** players currently scanned into a run at a court, rounded into ranges before they leave the server.
- **Courts:** seeded from OpenStreetMap; player-added courts sit in a review table until 3 different players have played there.

**Core tables to start with:** profiles, player\_codes, courts, court\_submissions, runs, run\_players, games, game\_players, result\_reports, disputes, points\_ledger, ratings, seasons, friendships, reports, blocks. Leaderboards are database views over points\_ledger, not their own table.

## Cloud, scaling and load balancing

You need the cloud, but you rent it. You don't set up servers or load balancers at launch: Supabase, Expo and Sentry run and balance that infrastructure for you.

**Architecture: every box is a rented service; you run no servers.**

```
Runs app (Expo + React Native, iPhone and Android)
  ├─ API calls ──────────► Supabase (managed cloud)
  │                          ├─ Auth ............ logins and sessions
  │                          ├─ Postgres + PostGIS  courts, points, streaks, RLS
  │                          ├─ Realtime ........ runs, live court activity
  │                          ├─ Storage ......... avatars, share cards
  │                          └─ Edge Functions .. QR tokens, push, anti-cheat
  │                                 └─ sends ──► Apple / Google push
  ├─ crash reports ──────► Sentry
  ◄─ builds and updates ── Expo EAS
```

The phone talks only to Supabase. Anything that needs a secret key, like sending push alerts or checking for cheating, runs in an Edge Function on the server.

**What it costs** (Supabase, checked November 2026 by [Toolradar](https://toolradar.com/tools/supabase/pricing) and [FocusReactive](https://focusreactive.com/blog/supabase-price/))

| Plan | Price | Includes | Use it for |
| --- | --- | --- | --- |
| Free | $0 | 500 MB database, 50K monthly active users, 2 projects; pauses after 7 days idle | Building and testing |
| Pro | $25/month + usage | 8 GB database, 100K monthly active users; $0.00325 per extra user | Launch. Free projects pause, so go Pro before real players arrive. |
| Team | $599/month | Adds SOC 2 compliance and priority support | Much later, if you sell to schools, leagues or brands |

Watch egress (data sent out): past the included amount it is $0.09 per GB, and video clips are the fastest way to hit that.

**What actually makes Runs scale**

- **Indexes.** A spatial index on court locations, and an index on check-ins by court and time. Most "slow app" problems are a missing index.
- **Push, don't poll.** Use Realtime for live counts instead of the app asking every few seconds.
- **Expire old data.** Check-ins end after about 2 hours, so live tables stay small.
- **Shrink media.** Compress and resize photos and clips on the phone before upload.
- **Rate limits.** Cap check-ins, challenges and reports per player per hour.
- **Three environments.** Separate dev, staging and production projects, so a test never touches real players.
- **Spend cap and backups.** Keep the spend cap on, and turn on point-in-time recovery once real players' data is in the database.

When you outgrow Pro, the next steps are a larger compute size, read replicas, and a CDN for clips. That is a good problem to have, and none of it changes your app code.

## Security checklist

The number one rule: **turn on Row Level Security (RLS) on every table and write a policy for each.** Researchers at UpGuard found more than 16,000 Supabase databases readable by anyone, caused by missing or broken RLS and misused keys ([BleepingComputer](https://bleepingcomputer.com/news/security/misconfigured-supabase-apps-expose-data-in-over-16-000-databases)). Supabase's public key ships inside your app on purpose; RLS is the only thing deciding what that key can see. A table made in the SQL editor starts with RLS off ([AxonBuild](https://axonbuild.com/blog/can-someone-steal-data-from-my-supabase-app/)).

The industry checklist for phone apps is the [OWASP Mobile Top 10 (2024)](https://owasp.org/www-project-mobile-top-10/). Here it is translated for Runs:

| Risk | What it looks like in Runs | What to do |
| --- | --- | --- |
| M1 Improper credential usage | A secret key pasted into the app code | Only the public key in the app. The service-role key lives in Edge Functions. |
| M2 Supply chain | A bad npm package | Few dependencies, lockfile committed, Dependabot alerts on. |
| M3 Auth and authorization | Player A edits Player B's profile or rep | RLS policies tied to the logged-in user. Rep is written only by server functions. |
| M4 Input and output validation | A username with script code, or a fake 9,000-point game | Validate on the server; check that a reported score is possible. |
| M5 Insecure communication | Data sent over plain HTTP | HTTPS only (Supabase default); never turn off certificate checks. |
| M6 Privacy controls | Anyone can see where a teen is right now | Next section. Location is the most sensitive thing Runs holds. |
| M7 Binary protections | Someone unpacks the app to cheat | Assume they will. Keep every rule on the server, not in the app. |
| M8 Misconfiguration | RLS off, public storage bucket, debug logs in release | Run Supabase's Security Advisor before every release. |
| M9 Insecure data storage | Login token in plain AsyncStorage | expo-secure-store for tokens; cache nothing sensitive. |
| M10 Weak cryptography | Homemade password hashing | Let Supabase Auth handle passwords; don't write your own crypto. |

**Before launch**

- [ ] RLS on for every table, with tests proving a logged-out user can't read or write
- [ ] Storage buckets private by default; signed links for clips
- [ ] Sign in with Apple offered if you offer Google or other social logins (Apple requires an equivalent option)
- [ ] Two-factor login on your own Supabase, GitHub, Apple and Google developer accounts
- [ ] Report and block buttons on every profile, clip and chat, plus a way for you to review reports
- [ ] An outside review: a security-savvy friend, a bug bounty, or a paid test against the [OWASP MASVS](https://mas.owasp.org/) checklist

## Protecting players: location and age

Runs is all-ages and location-based, so it sits under children's privacy law and new state age laws. Set the minimum age at 13 and build teen protections in from the start. This is a summary, not legal advice; have a lawyer review it before launch.

**The rules that apply (as of November 2026)**

| Rule | What it says | What Runs does |
| --- | --- | --- |
| [COPPA, amended](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule) | Covers apps aimed at under-13s or that knowingly collect their data. New rules apply from April 22, 2026, including written data retention policies. | 13+ minimum age, a neutral age question at sign-up, and delete any account found to be under 13. |
| [Texas App Store Accountability Act](https://appleinsider.com/articles/26/06/03/age-verification-now-mandatory-for-app-store-users-in-texas) | In force since June 4, 2026 after a court lifted the injunction. Under-18s need parental consent for downloads and purchases. | Read the player's age range from the store and respect parental consent. |
| Utah, Louisiana, California | Similar laws: Utah May 7, 2026, Louisiana July 1, 2026, California January 1, 2027 ([PageSuite](https://www.pagesuite.com/?p=2070)) | The same age-range handling covers all of them. |
| Apple's [Declared Age Range API](https://developer.apple.com/news/?id=8jzbigf4) | Gives an age bracket without a birth date; iOS 26 and later, worldwide | Use it on iOS to set teen or adult mode. |

**Location rules for Runs**

- **Store the court, not the coordinates.** Use GPS once to confirm a player is within about 100 m, save only the court ID, then throw the raw location away.
- **No live tracking.** Runs never follows a player around the map; it only knows the court they checked in at.
- **Check-ins expire** after about 2 hours and drop off the map.
- **Teen accounts (13 to 17):** others see a count ("8 hoopers here"), never the teen's name at a court. There is no messaging in the app.
- **Adult accounts:** public check-ins are opt-in, with a "ghost mode" switch that hides them.
- **Ask for location only while the app is open,** never in the background. It is safer for players and easier to get approved.

**Data you shouldn't collect at all:** exact birth dates (an age range is enough), contact lists, precise home location, and face or voice data. Biometric identifiers count as personal information under the amended COPPA rule, so skip face-matching features.

**Game safety rules**

- No in-app messaging and no friend requests at launch. Scanning shows a game card (handle, avatar, tier, record, streak, court rank, your head-to-head), never a real name, age or location history. Players under 18 never appear by name in live court callouts.
- Points can never be bet, sold or cashed out; that would bring in gambling laws. Sponsor prizes later need proper sweepstakes rules.
- The Terms include an injury waiver, because basketball is a contact sport.
- Disputes are handled quietly inside the app. Runs never labels anyone a cheater in public, because court arguments can turn physical.

## Monitoring and logs

Yes, you need monitoring from the first beta. Without it, you learn about a crash from a one-star review. Three layers cover it:

| Layer | Tool | What it tells you |
| --- | --- | --- |
| The app on phones | [Sentry for React Native](https://docs.expo.dev/guides/using-sentry) | Crashes and errors with the exact line, device and app version, plus session replays. Shows inside your Expo dashboard per release. |
| The backend | Supabase dashboard logs | Database, login and Edge Function logs, slow queries, Security Advisor warnings. |
| How players use it | A product analytics tool such as PostHog | Where new players drop off, which badges get chased, which courts come alive. |

**Set it up right**

- Run `npx @sentry/wizard@latest -i reactNative` once, then upload source maps after every `eas update` so errors point at your real code ([Expo guide](https://docs.expo.dev/guides/using-sentry)).
- Tag every error with the app version and update ID, so you know which release broke.
- **Never log personal data:** no locations, tokens, emails or messages in logs or analytics. Turn on Sentry's data scrubbing.

**Alerts worth getting on your phone**

- Crash-free sessions drop below 99.5%
- A new error type appears after a release
- A spike in failed logins or reports (someone may be attacking or harassing)
- Database CPU or storage above 80%
- Spending past a set amount this month

## App store requirements

These are the items that most often get first-time apps rejected. Build them before your first upload.

- [ ] **Delete account inside the app.** Apple requires it for any app with sign-up ([guideline 5.1.1(v)](https://developer.apple.com/support/offering-account-deletion-in-your-app)). Google requires the same plus a web page where someone who already uninstalled can request deletion ([Google Play](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en-GB)).
- [ ] **Privacy labels.** Fill in Apple's App Privacy section and Google's Data safety form honestly. They must match what the app and its SDKs (Sentry, analytics, maps) collect.
- [ ] **Privacy policy and terms** at a public URL, linked in the app and both store listings.
- [ ] **Location permission text** that says plainly why: "Runs uses your location to show courts near you and confirm check-ins."
- [ ] **User-generated content rules.** Clips, names and chat need a way to report and block, plus filtering for slurs and a way for you to act on reports.
- [ ] **Age rating** questionnaires on both stores, answered for chat and user content.
- [ ] **Sign in with Apple** alongside any other social login.
- [ ] **Developer accounts:** Apple Developer Program ($99/year) and Google Play Console ($25 one time).

## What makes it impressive

People judge an app in its first 30 seconds. Runs impresses if it feels like a game, not a form, and never shows an empty or broken screen.

**Feels fast**

- Opens to the lobby in under 2 seconds, drawn from cache, then refreshes live. The scanner opens instantly from the center button.
- Animations run at the phone's full frame rate (Reanimated runs them off the main thread).
- Every tap responds at once: optimistic updates, with a rollback if the server says no.

**Feels like a game**

- A VS screen before every ranked game, with both players' cards side by side.
- Haptics and sound when a scan locks in, a win confirms, or a tier goes up.
- A big points number after every confirmed win, with the streak bonus called out.
- Share cards: a ready-made image of your win, streak or rank for Instagram and group chats. Every share is free marketing.

**Never feels empty**

- Browse the lobby, courts and standings before making an account; sign-up starts at the first tap on Play.
- Sign-up in under 60 seconds: age range, one-tap sign-in, handle and avatar, phone check for ranked.
- If a court is quiet, show its last streak and nearby active courts instead of an empty screen.

**Feels finished**

- Dark mode, large-text support, and screen-reader labels on every button.
- Clear messages for no signal, no location permission, and no courts nearby.
- Same-day bug fixes through EAS Update instead of waiting on store review.
- Real beta testers first, through TestFlight on iPhone and internal testing on Google Play.

## Build roadmap

Build in four phases, and don't start the next until its gate passes. The core loop (scan an opponent, play, both report, get points) has to work well in 1v1 before team runs and leaderboards are worth anything.

**Roadmap: make the core loop work before adding the game layer.**

| Phase | What gets built | Gate to move on |
| --- | --- | --- |
| 1. Foundation | Expo app + Supabase, login and profiles, RLS on every table, Sentry and logging | Logged-out reads fail |
| 2. Core loop | Player QR + code, scan to start 1v1, both sides report, points + live counts | Testers use it weekly |
| 3. Game layer | Team runs and captains, ratings and tiers, leaderboards and seasons, VS and share cards | Security checklist done |
| 4. Beta and launch | One city or school, TestFlight and Play testing, fix what testers hit, submit to both stores | — |

Each gate is a test you can run: a logged-out request that can't read data, testers who come back on their own, and every box in the security and store checklists ticked.

## Sources

- [Expo SDK 58 changelog](https://expo.dev/changelog/sdk-58.md)
- [React Native ecosystem 2026 (Expo SDK 56, RN 0.85)](https://dev.to/davekurian/react-native-ecosystem-advances-with-expo-sdk-56-and-react-192-updates-in-2026-3df5)
- [Expo: Using Sentry](https://docs.expo.dev/guides/using-sentry)
- [Supabase Realtime docs](https://supabase.com/docs/guides/realtime.md)
- [Supabase PostGIS docs](https://supabase.com/docs/guides/database/extensions/postgis)
- [Supabase pricing, Toolradar (verified Nov 2026)](https://toolradar.com/tools/supabase/pricing)
- [Supabase pricing, FocusReactive](https://focusreactive.com/blog/supabase-price/)
- [Supabase vs Firebase, RapidDev](https://www.rapidevelopers.com/vs/supabase-vs-firebase)
- [16,000 misconfigured Supabase databases, BleepingComputer](https://bleepingcomputer.com/news/security/misconfigured-supabase-apps-expose-data-in-over-16-000-databases)
- [Can someone steal data from my Supabase app?, AxonBuild](https://axonbuild.com/blog/can-someone-steal-data-from-my-supabase-app/)
- [OWASP Mobile Top 10](https://owasp.org/www-project-mobile-top-10/)
- [OWASP MASVS](https://mas.owasp.org/)
- [Amended COPPA Rule, Federal Register](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule)
- [Texas age verification now mandatory, AppleInsider](https://appleinsider.com/articles/26/06/03/age-verification-now-mandatory-for-app-store-users-in-texas)
- [State app store age laws, PageSuite](https://www.pagesuite.com/?p=2070)
- [Apple: age requirements for apps in Texas](https://developer.apple.com/news/?id=8jzbigf4)
- [Apple: offering account deletion in your app](https://developer.apple.com/support/offering-account-deletion-in-your-app)
- [Google Play: account deletion requirements](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en-GB)
