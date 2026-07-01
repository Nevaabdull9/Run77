# Runs — Project Progress & Decisions

Last updated: November 13, 2026 (copied to this folder December 17, 2026)

## Where things live
- Build guide (stack, game system, backend, security, launch): docs/build-guide.md
- Prototype: design/prototype/ (the v2 "Ranked runs" screens are current; the v1 "Map and crews" screens are archived)
- Code folder: C:\Users\Sadeq\Desktop\Code Projects\Run 77 (the "77" is a coincidence, not a Luka reference)

## The idea
A mobile app that gets people playing pickup basketball again by making every game count. Players scan each other in, play, and both report the result; confirmed wins earn points and build a rank. Every game also spreads the app by word of mouth, because your opponent has to have it.

## Look (decided Nov 13, 2026)
- The user liked the video-game feel of Luka Dončić's 77X site (77x.world) as inspiration only: no Luka, 77 or 77X branding anywhere.
- An arcade draft (orange/cyan, slanted shapes, Bungee font) was rejected as not aesthetic enough.
- **Both modes.** Dark mode = Direction A "Night Court"; light mode = Direction B "Daylight". The prototype is drawn in A.
- Dark palette (A): background #0A0F0D, cards #111916, borders #1C2622, text #EEF5F1, muted #93A39B, green #2BE38A (you, wins, primary buttons, dark text #04140B on it), blue #4DA3FF (opponents, tiers, Team B), warm amber #FFC58A for streak callouts.
- Light palette (B): background #F7FAF8, cards #FFFFFF, borders #E2E9E5, text #0B1410, muted #5B6B63, green #1DBF73 (green text #0B7A49), blue #2563EB.
- Type: Unbounded for headings and numbers, Inter for body. Rounded cards (about 24 px).

## Navigation (decided Nov 13)
- Floating tab bar: **Play · Courts · [center Scan button] · Ranks · Me**.
- Me (profile) holds stats, streaks, avatar styles, recent games, settings and account deletion; "Show my player card" lives here. The center button always opens the scanner.
- Courts is a list (filters: nearby, busy now, hot streaks, lights) with a Map toggle that stays "coming soon" until a city has enough activity (around roadmap phase 3). Players can add a court only while standing at it.

## Social features (decided Nov 13)
- **No in-app messaging at all.** No friend requests for now.
- Teens and adults can play each other; games count the same for everyone.
- **What a scan shows (everyone):** a game card with handle, avatar, tier, season record, current streak, rank at that court, and your head-to-head record against them. Never a real name, age, phone number or location history. The dispute rate stays private.
- Players under 18 never appear by name in live court streak callouts (shown as "a player · 6 straight").
- Optional ideas offered, not yet decided: a teen-only standings tab; a "teens only" filter for team runs.

## Avatars (decided Nov 13)
- Avatars at launch, no photo uploads. Built avatar = initials on a chosen style (Mint, Ocean, Night at launch). More styles unlock by playing (Gold at Gold tier, Flame after 5 straight wins).
- Photos possibly later for adults only, with automatic moderation. Teens stay on avatars.

## Why we collect an age range (explained Nov 13)
- Legal: COPPA (under-13 rules, amended rule in force since April 22, 2026) and state app-store age laws (Texas in force since June 2026; Utah, Louisiana 2026; California 2027) require knowing whether a user is a minor and respecting parental consent.
- Safety: teen protections depend on it (no name in live court callouts, ranges not names at courts).
- Range only, never a birth date; Apple's Declared Age Range on iPhone.

## Game system (decided)
- **Player identity:** QR that refreshes every 30 seconds + permanent 6-character backup code.
- **1v1:** scan; both phones in the same court boundary; both report (score optional); matching reports → winner +3. Loser 0 for now (open idea: +1 for a confirmed loss).
- **Win streaks:** 3rd straight win +1, 4th +2, 5th+ +3 (max 6 per win). Beating someone on a 3+ streak = +2 streak-breaker bonus. Only confirmed ranked wins count; repeat wins over the same opponent don't extend a streak. Each court shows its hottest active streak.
- **Team games (2v2, 3v3, 5v5):** host starts a run; everyone scans the run QR once; host taps players into teams and picks captains; captains report; winners stay on with no rescanning. Guests play unranked; ranked only if most of each team has accounts (2 of 3, 4 of 5).
- **Launch formats:** 1v1, 2v2, 3v3, 5v5. The game of 21 later (assumed; not explicitly confirmed).
- **Mismatched reports:** disputed, no points for anyone, dispute rate tracked privately (limit ranked above ~30%); team players can flag within 15 minutes; a missing report stands after 24 hours.
- **Anti-farming:** cap ranked games vs the same opponent/lineup (e.g., 2/day), fewer points for repeats that week, one ranked account per verified phone number.
- **Points vs Rating:** Points for season leaderboards (court/city/overall, reset each season); hidden Elo-style Rating for tiers Bronze → Elite and fair matchups (separate for 1v1 and team).
- **Courts:** seeded from OpenStreetMap; player-added courts verified after 3 different players play there; private/home courts never shown; activity shown as ranges.
- **Fake GPS / fake phones:** Apple App Attest, Google Play Integrity, reject mocked locations.

## Sign-up and log-in (designed Nov 13)
- Browse without an account. Tapping Play or Scan starts sign-up (target under 60 seconds, opponent waiting).
- 4 steps: age range → Sign in with Apple / Google / email code (no passwords) → handle + avatar style → phone verification for ranked ("Not now" allows unranked play).
- Camera and location permissions at first scan. Stay logged in; tokens in secure storage.

## Prototype screens (v2 page)
Flow diagram; Lobby (court streaks); Player card (live QR); Scan; VS (the scan game card); Report; Win confirmed (+4 with streak bonus); Results don't match; Team run (2v2/3v3/5v5); Standings (Pier 6 / City / Everyone); Courts (list/map toggle); Me (avatar styles, stats, recent games); Join 1–4 (age, sign in, handle + avatar, phone). All names and numbers are sample data.

## Other decisions
- **Audience:** all ages, 13+ minimum. Ghost mode for everyone.
- **Legal guardrails:** points never bet, sold or cashed out; injury waiver in Terms; disputes never public; lawyer review before launch.
- **Stack:** React Native + Expo (EAS cloud builds; dev machine is Windows), TypeScript, Supabase (Postgres + PostGIS, Realtime, Auth, Storage, Edge Functions), Sentry.
- **Security rules:** RLS on every table; service-role key only in Edge Functions; points, streaks, ratings and result confirmation computed server-side only; store the court ID, never raw GPS; location only while the app is open.
- **Core tables:** profiles, player_codes, courts, court_submissions, runs, run_players, games, game_players, result_reports, disputes, points_ledger, ratings, seasons, reports, blocks (leaderboards and streaks are views over confirmed games; no friendships or messages tables at launch).
- **Team & methodology:** solo founder. Lean Startup; personal Kanban on GitHub Projects (WIP 1–2); 2-week cycles with a goal and a demo; PRs + CI even solo; decision log.

## Build roadmap
1. Foundation: Expo + Supabase, sign-up/login/profiles, RLS, Sentry. Gate: logged-out reads fail.
2. Core loop: player QR + code, scan to start 1v1, both sides report, points, streaks + court activity. Gate: testers use it weekly.
3. Game layer: team runs and captains, ratings and tiers, leaderboards and seasons, VS and share cards, Courts map toggle.
4. Beta in one city/school → submit to both stores. Gate: security + store checklists done.
Later: the game of 21, crews and turf, badges, sponsor challenges, adult profile photos, maybe friends.

## Next steps (pick up here)
1. Review the new screens (Courts, Me, Join 1–4) and the 5-slot tab bar; comment on anything off.
2. Build the Runs design system (dark + light tokens, type, buttons, cards, tab bar, avatar styles) from Directions A and B.
3. Detailed technical design: exact schema, RLS policies, rating math, streak rules, dispute rules, QR token signing.
4. Set up the repo: Expo project in Run 77, Supabase dev project, GitHub Projects board, CI.
