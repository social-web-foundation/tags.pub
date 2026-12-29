# Changelog

<!-- markdownlint-configure-file { "MD024": { "siblings_only": true } } -->

All notable changes to this project will be documented in this file.

The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.43.1] - 2026-12-29

### Added

- Give `@_followback@tags.pub` an avatar and an expanded profile explaining
  which posts get boosted and how to opt in.
- Run lint, unit tests, and database integration tests on pushes to `main`.
  Check the GitHub Actions workflow with actionlint on `main` and release tags.

### Changed

- Separate the opt-in instructions for individuals using the follow-back bot
  from the relay setup instructions for server administrators.
- Clarify which Mastodon versions support hiding bot notifications.
- Replace StandardJS with ESLint and neostandard for JavaScript and add
  markdownlint-cli2 for Markdown. Run both checks with `npm run lint` locally
  and before tests in CI.
- Update the transitive dependency brace-expansion.

### Fixed

- Resolve ShellCheck warnings in the Docker release workflow's version
  parsing and smoke test.

## [0.43.0] - 2026-12-28

### Changed

- Update activitypub-bot and enable queued public delivery for
  `TagBotFactory`. Actor inboxes can now return HTTP 202 without waiting for
  hashtag processing.
- Update mysql2 and sql-escaper, removing the transitive dependency on
  named-placeholders.

## [0.42.1] - 2026-12-27

### Fixed

- Use the same normalized username for hashtag bots and their contexts,
  preventing `Mismatched context` errors and inbox HTTP 500 responses for
  names requiring normalization.

## [0.42.0] - 2026-12-27

### Added

- Render more Activity Streams activity, actor, and object types in profile
  feeds through ap-components.
- Serve the default ap-components stylesheet at `GET /css/default.css`.

### Changed

- Update activitypub-bot.
- Refresh profile page cards, layouts, feed selectors, and loading
  placeholders with the default ap-components theme, including light and dark
  colour schemes.
- Normalize profile and feed content through JSON-LD models, including
  language maps and publication timestamps.
- Update transitive dependencies: ap-components, DOMPurify, http-message-sig,
  structured-headers, and semver.

### Fixed

- Improve actor layouts, icon rendering, Activity Streams type selection,
  and HTML link handling, including Mention and Hashtag link destinations.
- Reuse embedded collection pages without fetching them again and avoid
  duplicate card borders.

## [0.41.0] - 2026-12-17

### Added

- Accept incoming Ed25519 RFC 9421 HTTP Message Signatures through
  activitypub-bot.
- Support RSA and Ed25519 Multikey public keys, including keys embedded or
  referenced in actors' `authentication` properties.

### Changed

- Update activitypub-bot from 0.59.0 to 0.60.1.
- Advertise HTTP Message Signature requirements without prescribing a signing
  algorithm in `Accept-Signature` response headers.
- Update development dependencies: activitypub-nock, activitystrea.ms, nock,
  and redis, and the transitive cross-spawn dependency.

### Fixed

- Verify HTTP signature body digests against the exact received bytes.
- Prefer populated objects over ID-only references when resolving remote
  objects with duplicate IDs.
- Bundle missing FEP JSON-LD contexts and update existing context definitions
  for offline use.

## [0.40.3] - 2026-11-24

### Changed

- Update activitypub-bot, activitypub-nock, and activitystrea.ms, and adapt tests
  to the new startup lifecycle.

## [0.40.2] - 2026-11-24

### Fixed

- Fix shared inbox and relay server tests to expect URI references in
  `Undo.object.object`.

## [0.40.1] - 2026-11-24

### Changed

- Update activitypub-bot

## [0.40.0] - 2026-11-23

### Changed

- Update activitypub-bot

## [0.39.0] - 2026-11-18

### Changed

- Update activitypub-bot
- Update development dependencies: nock, redis, and supertest.

## [0.38.3] - 2026-10-23

### Changed

- Update activitypub-bot

### Security

- Rebuild with patched Node.js for CVE-2026-111497

## [0.38.2] - 2026-10-20

### Changed

- Update activitypub-bot and activitystrea.ms dependencies.
- Apply StandardJS formatting and remove unused test variables.

### Fixed

- Resolve activitypub-bot from npm instead of a local directory in the
  lockfile, fixing dependency installation in CI.

## [0.38.1] - 2026-10-20

### Added

- Inbox regression test for activities referencing the FEP-ef61 Portable
  Objects context, including processing when the context URL is unavailable.

### Fixed

- Update activitypub-bot to bundle JSON-LD contexts locally, including FEP
  and Social Web contexts, avoiding remote context fetch failures.
- Update @digitalbazaar/http-client to fix compatibility between fetch and
  Undici when retrieving remote JSON-LD contexts.

## [0.38.0] - 2026-10-19

### Added

- PostgreSQL, Redis, and on-disk SQLite integration tests in CI.
- Configurable database and Redis backends for tests, with shared fixture
  cleanup and a `test:serial` script.
- Smoke tests for AMD64 and ARM64 Docker images before publishing the SHA
  and release tags.

### Changed

- Support Node.js 22, 24, and 26, with CI coverage for all three versions.
- Use Node.js 26 in the Alpine Docker image.
- Update activitypub-bot, activitypub-nock, Nock, and supertest dependencies.

### Fixed

- Adapt HTTP mocking and collection assertions to the updated dependencies.
- Avoid concurrent SQLite in-memory transactions in tests by using one
  delivery worker and skipping the relay-server suite with that backend.

## [0.37.2] - 2026-10-10

### Updated

- Dependencies: http-cache-semantics, brace-expansion, moment.

## [0.37.1] - 2026-10-10

### Fixed

- Installed activitypub-bot from npm for lockfile.

## [0.37.0] - 2026-10-10

### Updated

- Dependency: activitypub-bot.

## [0.36.0] - 2026-10-05

### Updated

- Dependencies: activitypub-bot, activitypub-nock, activitystrea.ms, and supertest,
  and transitive dependencies ip-address and undici.

## [0.35.2] - 2026-09-29

### Updated

- activitypub-bot to 0.51.2.
- Transitive dependencies: @humanfs/core, @humanfs/node, csv-parse,
  iconv-lite, js-yaml, lru.min, minimatch, mysql2, and qs.
- GitHub Actions: actions/checkout and actions/setup-node to v7.

## [0.35.1] - 2026-08-17

### Updated

- 14 dependencies

## [0.35.0] - 2026-08-17

### Updated

- dependencies: activitystrea.ms, activitypub-bot, activitypub-nock

## [0.34.0] - 2026-08-07

### Added

- Dark mode!
- Better typography! Thanks Cassidy!

## [0.33.3] - 2026-07-02

### Updated

- activitypub-bot to 0.51.2 to hide profile pages from search engines.

## [0.33.2] - 2026-07-02

### Added

- Documentation on personal hashtag handling.

## [0.33.1] - 2026-07-02

### Fixed

Blocklist wasn't working on mixed-case tagnames.

## [0.33.0] - 2026-07-02

### Added

- HASHTAG_BLOCKLIST environment variable is a comma-separated list of hashtags
  to skip on the server. Hashtags on this list will not be given profiles or
  user accounts.

## [0.32.1] - 2026-06-30

### Updated

- activitypub-bot to fix problems with Delete activities

## [0.32.0] - 2026-06-30

### Updated

- activitypub-bot to include domain blocking

## [0.31.3] - 2026-06-28

### Fixed

- Link to opt-in section

## [0.31.2] - 2026-06-28

### Updated

- activitypub-bot to log subject in inboxes

## [0.31.1] - 2026-06-28

### Added

- Documentation on how to opt in to the service

## [0.31.0] - 2026-06-28

### Added

- Upgrade activitypub-bot with better nodeinfo standard support and support for
  forceUnsubscribe in MastodonRelayClient
- FORCE_UNSUBSCRIBE environment variable to unsubscribe the relay bot from
  remote servers

## [0.30.6] - 2026-06-28

### Added

- Documentation about using the bot notifications filter option in Mastodon 4.6.

### Removed

- Documentation about using open relays.

## [0.30.5] - 2026-06-06

### Fixed

- Check for block on Announce.object as well as on the actor, to get around bug
  in Mastodon that lets remote servers fetch an actor even if blocked.
- Links to Social Web Foundation only in the home page.

## [0.30.4] - 2026-06-04

### Added

- Links to Social Web Foundation and Sovereign Tech Agency much earlier in the
  home page.

## [0.30.3] - 2026-06-04

### Added

- Note in documentation about waiting a few minutes after adding tags to your profile.

## [0.30.2] - 2026-06-04

### Fixed

- Check error codes when fetching actor to determine if it suggests that the
  actor is blocking the server or bot. If so, don't share content.

### Changed

- Upgrade activitypub-bot with less aggressive caching for actors so that adding
  #NoBots or equivalent to profile will be respected immediately.

## [0.30.1] - 2026-05-28

### Changed

- Upgrade activitypub-bot with better status codes for invalid signatures or
  missing keys.

## [0.30.0] - 2026-05-28

### Changed

- Upgrade activitypub-bot with /robots.txt, /favicon.ico, and
  other bug fixes and optimizations.

## [0.29.3] - 2026-05-26

### Fixed

- Upgrade activitypub-bot with better checks for actor-activity relationships
  in ActivityHandler.

## [0.29.2] - 2026-05-25

### Changed

- Upgraded activitypub-bot with persistent caching for active user queries.

## [0.29.1] - 2026-05-25

### Changed

- Upgraded activitypub-bot with better index for active user queries.

## [0.29.0] - 2026-05-25

### Changed

- Upgraded activitypub-bot with more nodeinfo
  endpoints, better SSRF protection, and better
  XSS protection.

## [0.28.17] - 2026-05-14

### Fixed

- Upgraded activitypub-bot to use keep-alive connections and to properly timeout
  requests.

## [0.28.16] - 2026-05-12

### Fixed

- Upgraded activitypub-bot to stop memory leak.

## [0.28.15] - 2026-05-11

### Changed

- Upgraded activitypub-bot for more lenient handling of 404 signature error
  status (Threads) and mismatched object id/url pairs (GoToSocial).
- Upgraded activitypub-nock for better match between object id and URL.

## [0.28.14] - 2026-05-11

### Changed

- Upgraded activitypub-bot for dependencies and better handling of
unusual X-RateLimit-Reset values.

## [0.28.13] - 2026-05-10

### Changed

- Upgraded activitypub-bot to have better error handling in queues and depend on
  inbox forwarding for remote collections if possible.

## [0.28.12] - 2026-05-10

### Changed

- Upgraded activitypub-bot to use persistent remote object cache and reduce
  memory usage.

## [0.28.11] - 2026-05-09

### Changed

- Upgraded activitypub-bot, activitypub-nock, and activitystrea.ms.

## [0.28.10] - 2026-04-29

### Fixed

- Use anyascii to convert non-ascii hashtags into something
  that works as a Fediverse handle.

## [0.28.9] - 2026-04-29

### Fixed

- Reformat tagbot icon to have a white background and fit
  in a circular display
- Upgrade activitypub-bot to avoid infinite retries on 429

## [0.28.8] - 2026-04-29

### Fixed

- Upgrade activitypub-bot to log memory usage

## [0.28.7] - 2026-04-27

### Fixed

- Upgrade activitypub-bot to avoid stall during Followback
  bot initialization

## [0.28.6] - 2026-04-27

### Fixed

- Upgrade activitypub-bot to clear out
  legacy actors stuck in `pendingFollowing` collection.

## [0.28.5] - 2026-04-27

### Fixed

- Upgrade activitypub-bot to clean up followbackbot social graph.
- Document followback bot in home page.

## [0.28.4] - 2026-04-27

### Fixed

- tagbot icon added.
- better description of tagbot, including trademark
  disclaimer and links.
- README.md
- add FAQ to homepage
- add Why is this needed? to FAQ

## [0.28.3] - 2026-04-26

### Fixed

- Use activitypub-bot 0.45.4 to fix issues with throttled distributions failing
  instead of retrying.

## [0.28.2] - 2026-04-24

### Fixed

- Use activitypub-bot 0.45.3 to fix issues with Announce
  activity summaries.

## [0.28.1] - 2026-04-24

### Fixed

- Use activitypub-bot 0.45.2 to fix interop issues
  with Misskey and Pixelfed.

## [0.28.0] - 2026-04-23

### Added

- Relay client now announces tagged content when it receives
  an Announce activity from a subscribed relay
- Info-level log entry when a tag bot shares content

### Changed

- Upgrade activitypub-bot to 0.45.1
- Consolidate relay clients into a single `_relayclient` bot
  that takes an array of relays
- Tag bot description uses a clearer name for the tag

## [0.27.3] - 2026-04-21

### Fixed

- Upgrade activitypub-bot to 0.41.3

## [0.27.2] - 2026-04-21

### Fixed

- Fast-fail on a bad tag name
- Handle objects with no `name` when extracting names

## [0.27.1] - 2026-04-13

### Fixed

- Upgrade activitypub-bot to 0.41.2

## [0.27.0] - 2026-04-13

### Changed

- Upgrade activitypub-bot to 0.41.0

## [0.26.0] - 2026-04-13

### Changed

- Upgrade activitypub-bot to 0.40.2

## [0.25.4] - 2026-04-11

### Fixed

- Upgrade activitypub-bot to 0.39.6

## [0.25.3] - 2026-04-10

### Fixed

- Upgrade activitypub-bot to 0.39.3

## [0.25.2] - 2026-04-10

### Fixed

- Upgrade activitypub-bot to 0.39.2

## [0.25.1] - 2026-04-10

### Changed

- Upgrade activitypub-bot to 0.39.1

## [0.25.0] - 2026-04-10

### Changed

- Upgrade activitypub-bot to 0.39.0

## [0.24.0] - 2026-04-07

### Changed

- Upgrade activitypub-bot to 0.38.4

## [0.23.1] - 2026-04-04

### Changed

- Upgrade activitypub-bot to 0.37.1

## [0.23.0] - 2026-04-04

### Changed

- Upgrade activitypub-bot to 0.37.0

## [0.22.1] - 2026-04-02

### Changed

- Upgrade activitypub-bot to 0.36.2

## [0.22.0] - 2026-03-31

### Changed

- Upgrade activitypub-bot to 0.36.0

## [0.21.0] - 2026-03-30

### Changed

- Upgrade activitypub-bot to 0.35.0

## [0.20.0] - 2026-03-29

### Changed

- Upgrade activitypub-bot to 0.34.1

## [0.19.0] - 2026-03-26

### Changed

- Upgrade activitypub-bot to 0.33.0

### Fixed

- Typo in docs: "you" -> "your" (thanks @gam3)

## [0.18.2] - 2026-03-24

### Changed

- Upgrade activitypub-bot to 0.32.3

## [0.18.1] - 2026-03-24

### Changed

- Upgrade activitypub-bot to 0.32.1

## [0.18.0] - 2026-03-24

### Changed

- Upgrade activitypub-bot to 0.32.0

## [0.17.1] - 2026-03-22

### Fixed

- Upgrade activitypub-bot to 0.31.1

## [0.17.0] - 2026-03-22

### Changed

- Upgrade `RelayClientBot` constructor usage
- Upgrade activitypub-bot to 0.31.0

## [0.16.3] - 2026-03-21

### Fixed

- Upgrade activitypub-bot to 0.30.6

## [0.16.2] - 2026-03-21

### Fixed

- Upgrade activitypub-bot to 0.30.5

## [0.16.1] - 2026-03-21

### Changed

- Upgrade activitypub-bot to 0.30.4

## [0.16.0] - 2026-03-21

### Added

- Opt-out with the singular `#NoBot` hashtag

### Changed

- Docs updated for `NoBot` singular

### Fixed

- Quote handling in `index.html`

## [0.15.2] - 2026-03-21

### Fixed

- Upgrade activitypub-bot to 0.30.2

## [0.15.1] - 2026-03-21

### Changed

- Upgrade activitypub-bot to 0.30.1

## [0.15.0] - 2026-03-19

### Changed

- Upgrade activitypub-bot with server Webfinger support

## [0.14.3] - 2026-03-19

### Fixed

- Install activitypub-bot bug fixes

## [0.14.2] - 2026-03-18

### Changed

- Upgrade activitypub-bot to 0.28.4

## [0.14.1] - 2026-03-18

### Changed

- Upgrade activitypub-bot to 0.28.3

## [0.14.0] - 2026-03-18

### Changed

- Upgrade activitypub-bot

## [0.13.4] - 2026-03-17

### Changed

- Upgrade activitypub-bot so outbound requests respect rate limits

## [0.13.3] - 2026-03-17

### Changed

- Upgrade GitHub Action versions

### Fixed

- Regex for the "no contact" opt-out check

## [0.13.2] - 2026-03-17

### Added

- Pass actors to `botcontext.announceObject()`

### Changed

- Upgrade activitypub-bot to 0.26.0

## [0.13.1] - 2026-03-17

### Fixed

- Upgrade activitypub-bot to 0.25.1 to fix relay issues

## [0.13.0] - 2026-03-16

### Added

- FollowBack bot so people can connect on their own
- Contributor Covenant Code of Conduct

### Changed

- Upgrade activitypub-bot

## [0.12.0] - 2026-03-12

### Added

- Skip sharing content from authors with `#NoBots` or `#NoTagsPub`
  in their profile

### Changed

- Upgrade activitypub-nock to 0.6.0

## [0.11.0] - 2026-03-12

### Changed

- Upgrade activitypub-bot to 0.24.1

### Fixed

- Handle Create activities correctly when they have no tags
- Also unsubscribe bots

## [0.10.0] - 2026-03-11

### Added

- Subscribe to remote relays

### Changed

- Upgrade activitypub-bot to 0.24.0

## [0.9.1] - 2026-03-11

### Added

- Table of contents on the home page

### Changed

- Home page centre column is readable and responsive

### Fixed

- Documented contact for privacy questions

## [0.9.0] - 2026-03-11

### Added

- Home page for tags.pub

### Changed

- Upgrade activitypub-bot to 0.23.0
- Upgrade activitypub-bot to 0.22.0

### Fixed

- How `makeApp()` is called

## [0.8.0] - 2026-03-09

### Changed

- Tag full name is now `#` plus the tag name
- Upgrade activitypub-bot to 0.21.2

### Fixed

- Tests clean up the app after running

## [0.7.1] - 2026-02-25

### Fixed

- Upgrade activitypub-bot to fix summary

## [0.7.0] - 2026-02-18

### Added

- Relay server inbox test

### Fixed

- Public inbox test

## [0.6.0] - 2026-02-18

### Changed

- Upgrade activitypub-bot to 0.21.0

## [0.5.0] - 2026-02-18

### Added

- Relay server bot

### Changed

- Upgrade activitypub-bot to 0.20.1

## [0.4.0] - 2026-02-17

### Changed

- Upgrade activitypub-bot to 0.19.0

## [0.3.0] - 2026-02-13

### Added

- Dockerfile
- Build Docker image on tag

### Changed

- Upgrade activitypub-bot

## [0.2.0] - 2026-01-28

### Added

- Initial `TagBot` and `TagBotFactory`
- Share tagged public objects
- Undo shares on update
- Clear tags on delete
- Bots and tests

### Changed

- Upgrade activitypub-bot (through 0.16.3)

[Unreleased]: https://github.com/social-web-foundation/tags.pub/compare/v0.43.1...HEAD
[0.43.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.43.0...v0.43.1
[0.43.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.42.1...v0.43.0
[0.42.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.42.0...v0.42.1
[0.42.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.41.0...v0.42.0
[0.41.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.40.3...v0.41.0
[0.40.3]: https://github.com/social-web-foundation/tags.pub/compare/v0.40.2...v0.40.3
[0.40.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.40.1...v0.40.2
[0.40.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.40.0...v0.40.1
[0.40.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.39.0...v0.40.0
[0.39.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.38.3...v0.39.0
[0.38.3]: https://github.com/social-web-foundation/tags.pub/compare/v0.38.2...v0.38.3
[0.38.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.38.1...v0.38.2
[0.38.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.38.0...v0.38.1
[0.38.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.37.2...v0.38.0
[0.37.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.37.1...v0.37.2
[0.37.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.37.0...v0.37.1
[0.37.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.36.0...v0.37.0
[0.36.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.35.2...v0.36.0
[0.35.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.35.1...v0.35.2
[0.35.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.35.0...v0.35.1
[0.35.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.34.0...v0.35.0
[0.34.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.33.3...v0.34.0
[0.33.3]: https://github.com/social-web-foundation/tags.pub/compare/v0.33.2...v0.33.3
[0.33.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.33.1...v0.33.2
[0.33.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.33.0...v0.33.1
[0.33.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.32.1...v0.33.0
[0.32.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.32.0...v0.32.1
[0.32.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.31.3...v0.32.0
[0.31.3]: https://github.com/social-web-foundation/tags.pub/compare/v0.31.2...v0.31.3
[0.31.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.31.1...v0.31.2
[0.31.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.31.0...v0.31.1
[0.31.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.30.6...v0.31.0
[0.30.6]: https://github.com/social-web-foundation/tags.pub/compare/v0.30.5...v0.30.6
[0.30.5]: https://github.com/social-web-foundation/tags.pub/compare/v0.30.4...v0.30.5
[0.30.4]: https://github.com/social-web-foundation/tags.pub/compare/v0.30.3...v0.30.4
[0.30.3]: https://github.com/social-web-foundation/tags.pub/compare/v0.30.2...v0.30.3
[0.30.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.30.1...v0.30.2
[0.30.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.30.0...v0.30.1
[0.30.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.29.3...v0.30.0
[0.29.3]: https://github.com/social-web-foundation/tags.pub/compare/v0.29.2...v0.29.3
[0.29.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.29.1...v0.29.2
[0.29.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.29.0...v0.29.1
[0.29.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.17...v0.29.0
[0.28.17]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.16...v0.28.17
[0.28.16]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.15...v0.28.16
[0.28.15]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.14...v0.28.15
[0.28.14]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.13...v0.28.14
[0.28.13]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.12...v0.28.13
[0.28.12]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.11...v0.28.12
[0.28.11]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.10...v0.28.11
[0.28.10]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.9...v0.28.10
[0.28.9]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.8...v0.28.9
[0.28.8]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.7...v0.28.8
[0.28.7]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.6...v0.28.7
[0.28.6]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.5...v0.28.6
[0.28.5]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.4...v0.28.5
[0.28.4]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.3...v0.28.4
[0.28.3]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.2...v0.28.3
[0.28.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.1...v0.28.2
[0.28.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.28.0...v0.28.1
[0.28.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.27.3...v0.28.0
[0.27.3]: https://github.com/social-web-foundation/tags.pub/compare/v0.27.2...v0.27.3
[0.27.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.27.1...v0.27.2
[0.27.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.27.0...v0.27.1
[0.27.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.26.0...v0.27.0
[0.26.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.25.4...v0.26.0
[0.25.4]: https://github.com/social-web-foundation/tags.pub/compare/v0.25.3...v0.25.4
[0.25.3]: https://github.com/social-web-foundation/tags.pub/compare/v0.25.2...v0.25.3
[0.25.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.25.1...v0.25.2
[0.25.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.25.0...v0.25.1
[0.25.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.24.0...v0.25.0
[0.24.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.23.1...v0.24.0
[0.23.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.23.0...v0.23.1
[0.23.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.22.1...v0.23.0
[0.22.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.22.0...v0.22.1
[0.22.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.21.0...v0.22.0
[0.21.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.20.0...v0.21.0
[0.20.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.19.0...v0.20.0
[0.19.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.18.2...v0.19.0
[0.18.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.18.1...v0.18.2
[0.18.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.18.0...v0.18.1
[0.18.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.17.1...v0.18.0
[0.17.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.17.0...v0.17.1
[0.17.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.16.3...v0.17.0
[0.16.3]: https://github.com/social-web-foundation/tags.pub/compare/v0.16.2...v0.16.3
[0.16.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.16.1...v0.16.2
[0.16.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.16.0...v0.16.1
[0.16.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.15.2...v0.16.0
[0.15.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.15.1...v0.15.2
[0.15.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.15.0...v0.15.1
[0.15.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.14.3...v0.15.0
[0.14.3]: https://github.com/social-web-foundation/tags.pub/compare/v0.14.2...v0.14.3
[0.14.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.14.1...v0.14.2
[0.14.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.14.0...v0.14.1
[0.14.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.13.4...v0.14.0
[0.13.4]: https://github.com/social-web-foundation/tags.pub/compare/v0.13.3...v0.13.4
[0.13.3]: https://github.com/social-web-foundation/tags.pub/compare/v0.13.2...v0.13.3
[0.13.2]: https://github.com/social-web-foundation/tags.pub/compare/v0.13.1...v0.13.2
[0.13.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.13.0...v0.13.1
[0.13.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.12.0...v0.13.0
[0.12.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.11.0...v0.12.0
[0.11.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.10.0...v0.11.0
[0.10.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.9.1...v0.10.0
[0.9.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.9.0...v0.9.1
[0.9.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.7.1...v0.8.0
[0.7.1]: https://github.com/social-web-foundation/tags.pub/compare/v0.7.0...v0.7.1
[0.7.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/social-web-foundation/tags.pub/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/social-web-foundation/tags.pub/releases/tag/v0.2.0
