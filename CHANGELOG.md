# Changelog

All notable changes to this project are documented here. The format is
based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions
follow the extension's `manifest.json` version (patch = fixes, minor =
user-visible features); the Apps Script relay has its own `RELAY_VERSION`,
noted here when it changes.

## [Unreleased]

## [1.0.5] — 2026-10-23

### Changed
- Emails pin relative statuses to the date they meant when scraped:
  "Was: Arriving Saturday" now reads "Was: Arriving Saturday, Oct 17",
  which stays meaningful when the email arrives days later.

### Fixed
- Split orders (items shipped in several boxes) were judged by whichever
  shipment Amazon listed first, so their status and date could flip between
  shipments and produce phantom updates. The scraper now reads every
  shipment: the order counts as delivered only once all shipments are, uses
  the latest date, and notes partial progress in the status text
  ("1 of 2 shipments delivered") as a minor, non-emailed change.
- Items in multi-item shipments (Amazon's `yo-enhanced-title` layout) were
  missing from emails and CSV exports.

## [1.0.4] — 2026-10-23

### Fixed
- A delivered (or canceled/returned) order whose date text changed — e.g.
  "Delivered October 5" → "Delivered October 6" on a split shipment — was
  emailed as "delayed by 1 day". Date shifts within a terminal status are
  now recorded as minor text changes, which are not emailed.

### Changed
- Setup instructions refined from a real clean-machine walkthrough: the
  Script Properties save-twice quirk, and how to find your script again at
  script.google.com when updating the relay.

### Added
- Community/project files: `CONTRIBUTING.md`, `AGENTS.md`, issue and PR
  templates, this changelog.
- In-repo test suite: `node tests/test.mjs` (scheduler, differ, sanitizers,
  icon state machine, content-script CSV path).

### Removed
- The `spike/` capability experiments. Everything they existed to prove
  (jittered alarms across SW death/restart, tab query without the `tabs`
  permission, notification buttons on Windows, the Apps Script relay
  round-trip) has been verified in the shipped extension. They remain in
  git history.

## [1.0.3] — 2026-07-25

Initial public release. Relay version 1.0.1.

- Monitors the user's own open Amazon "Your Orders" tab on a jittered
  schedule (default 45–75 min) with configurable local-time quiet hours.
- Change detection (new order / status transitions / arrival-date moves)
  with structural safety guards: order absence is never a change; empty
  scrapes are anomalies, never diffed.
- Desktop notifications and batched plain-text emails via a self-deployed
  Google Apps Script relay (no OAuth, no third-party servers).
- State-aware toolbar icon (active / quiet-hours "Zzz" / paused) driven by
  a derived state machine, plus a red "!" badge when monitoring needs
  attention (no orders tab, signed out).
- CSV export of the current orders page (formula-injection-neutralized).
- Security hardening from an external review: true pause semantics,
  boundary sanitization, URL allowlists, single-writer storage, atomic
  relay rate limiting.
- Debug tooling: event ring buffer, SW-console recipes (`docs/DEBUG.md`).

Versions before 1.0.3 predate the public repository and are not tracked.
