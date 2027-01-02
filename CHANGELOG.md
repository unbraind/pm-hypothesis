# Changelog

## 2027.1.2 - 2027-01-02

### Fixed

- Require pm 2026.11.23, because with older versions a command started through the SDK can wait forever ([pm-hypothesis-minimum-pm](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-minimum-pm.toon))

### Security

- Use a patched glob in the coverage tool ([pm-hypothesis-glob-15](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/chores/pm-hypothesis-glob-15.toon))

## 2027.1.1 - 2027-01-01

### Dependencies

- Bump jscpd ([#156](https://github.com/unbraind/pm-hypothesis/pull/156))
- Bump minimatch from 11.0.12 to 11.0.31 ([#155](https://github.com/unbraind/pm-hypothesis/pull/155))

## 2026.12.31 - 2026-12-31

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#153](https://github.com/unbraind/pm-hypothesis/pull/153))

## 2026.12.30 - 2026-12-30

### Fixed

- Run the Bun gate of CI Deep at quick depth ([pm-hypothesis-quick-bun-gate](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-quick-bun-gate.toon))

### Other

- Make the first pm-hypothesis investigation reproducible ([pm-hypothesis-first-use](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/tasks/pm-hypothesis-first-use.toon))

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#149](https://github.com/unbraind/pm-hypothesis/pull/149))

## 2026.12.29 - 2026-12-29

### Fixed

- Daily release never publishes: npm reads release-artifact/package.tgz as a GitHub repository ([pm-hypothesis-1d7g](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-1d7g.toon)) (recorded late, declared release v2026.10.25)

### Other

- Adopt the released reusable Daily Release caller ([pm-hypothesis-release-caller-rollout](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/tasks/pm-hypothesis-release-caller-rollout.toon)) (recorded late, declared release v2026.10.25)
- Use the unbrained commit identity ([pm-hypothesis-identity-unbrained](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/chores/pm-hypothesis-identity-unbrained.toon)) (recorded late, declared release v2026.11.20)
- Explain every option in the help ([pm-hypothesis-option-help](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/tasks/pm-hypothesis-option-help.toon))

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#146](https://github.com/unbraind/pm-hypothesis/pull/146))

## 2026.12.28 - 2026-12-28

### Dependencies

- Bump unbraind/pm-ops/.github/workflows/daily-release.yml ([#142](https://github.com/unbraind/pm-hypothesis/pull/142))
- Bump unbraind/pm-github/.github/workflows/pm-github-sync.yml ([#141](https://github.com/unbraind/pm-hypothesis/pull/141))

## 2026.12.27 - 2026-12-27

### Closed

- Closed: Coordinate Bash-free routing tests with the Brand and Glossary CI owners ([pm-hypothesis-github-b1aca04cba32-64](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-github-b1aca04cba32-64.toon))

## 2026.12.26 - 2026-12-26

### Fixed

- Changelog automation test starts no telemetry ([pm-hypothesis-changelog-fixture-telemetry](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-changelog-fixture-telemetry.toon))

### Closed

- Closed: Node 22 release checks can fail during changelog fixture cleanup with ENOTEMPTY ([pm-hypothesis-github-b1aca04cba32-134](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-github-b1aca04cba32-134.toon))

### Dependencies

- Bump pm-changelog ([#137](https://github.com/unbraind/pm-hypothesis/pull/137))

## 2026.12.25 - 2026-12-25

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#132](https://github.com/unbraind/pm-hypothesis/pull/132))

## 2026.12.24 - 2026-12-24

### Fixed

- Authenticate CI release lookups and continue merged releases from their tag ([pm-hypothesis-ci-token-continuation](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-ci-token-continuation.toon))

### Dependencies

- Bump pm-changelog ([#130](https://github.com/unbraind/pm-hypothesis/pull/130))
- Bump the dependencies group across 1 directory with 2 updates ([#124](https://github.com/unbraind/pm-hypothesis/pull/124))

## 2026.12.23 - 2026-12-23

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#127](https://github.com/unbraind/pm-hypothesis/pull/127))

## 2026.12.22 - 2026-12-22

### Dependencies

- Bump unbraind/pm-ops/.github/workflows/daily-release.yml ([#69](https://github.com/unbraind/pm-hypothesis/pull/69))

## 2026.12.21 - 2026-12-21

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#123](https://github.com/unbraind/pm-hypothesis/pull/123))

## 2026.12.20 - 2026-12-20

### Dependencies

- Bump the codeql-action group with 2 updates ([#120](https://github.com/unbraind/pm-hypothesis/pull/120))
- Bump unbraind/pm-github/.github/workflows/pm-github-sync.yml ([#121](https://github.com/unbraind/pm-hypothesis/pull/121))

## 2026.12.19 - 2026-12-19

### Dependencies

- Bump the pm-toolchain group with 3 updates ([#117](https://github.com/unbraind/pm-hypothesis/pull/117))
- Bump @babel/eslint-parser ([#118](https://github.com/unbraind/pm-hypothesis/pull/118))

## 2026.12.18 - 2026-12-18

### Dependencies

- Bump pm-ops ([#115](https://github.com/unbraind/pm-hypothesis/pull/115))

## 2026.12.17 - 2026-12-17

### Dependencies

- Bump pm-ops ([#113](https://github.com/unbraind/pm-hypothesis/pull/113))
- Bump eslint ([#111](https://github.com/unbraind/pm-hypothesis/pull/111))

## 2026.12.16 - 2026-12-16

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#110](https://github.com/unbraind/pm-hypothesis/pull/110))

## 2026.12.15 - 2026-12-15

### Other

- Restore published changelog corrections ([pm-hypothesis-restore-published-sections-1214](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/chores/pm-hypothesis-restore-published-sections-1214.toon))

### Dependencies

- Bump the dependencies group with 2 updates ([#108](https://github.com/unbraind/pm-hypothesis/pull/108))

## 2026.12.14 - 2026-12-14

### Dependencies

- Bump the codeql-action group with 2 updates ([#102](https://github.com/unbraind/pm-hypothesis/pull/102))
- Bump unbraind/pm-github/.github/workflows/pm-github-sync.yml ([#103](https://github.com/unbraind/pm-hypothesis/pull/103))

## 2026.12.13 - 2026-12-13

### Security

- Clear the moderate glob advisories in the development dependency graph ([pm-hypothesis-yybt](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/tasks/pm-hypothesis-yybt.toon))

### Other

- Restore the first npm release tag and changelog section ([pm-hypothesis-first-release-tag-1213](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/chores/pm-hypothesis-first-release-tag-1213.toon))

## 2026.12.11 - 2026-12-11

### Fixed

- Keep schema incompatibility proofs under PM CLI registration refusals ([pm-hypothesis-schema-registration-refusal](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-schema-registration-refusal.toon))

### Dependencies

- Bump the pm-toolchain group across 1 directory with 3 updates ([#86](https://github.com/unbraind/pm-hypothesis/pull/86))

## 2026.12.8 - 2026-12-08

### Dependencies

- Bump the dependencies group with 2 updates ([#87](https://github.com/unbraind/pm-hypothesis/pull/87))

## 2026.12.7 - 2026-12-07

### Dependencies

- Bump unbraind/pm-github/.github/workflows/pm-github-sync.yml ([#83](https://github.com/unbraind/pm-hypothesis/pull/83))
- Bump actions/setup-node from 7.1.0 to 7.2.0 ([#84](https://github.com/unbraind/pm-hypothesis/pull/84))

## 2026.12.5 - 2026-12-05

### Dependencies

- Bump the pm-toolchain group with 2 updates ([#81](https://github.com/unbraind/pm-hypothesis/pull/81))

## 2026.12.4 - 2026-12-04

### Dependencies

- Bump cross-spawn from 7.0.6 to 7.1.2 ([#79](https://github.com/unbraind/pm-hypothesis/pull/79))
- Bump the pm-toolchain group across 1 directory with 3 updates ([#77](https://github.com/unbraind/pm-hypothesis/pull/77))

## 2026.11.29 - 2026-11-29

### Fixed

- Keep the ordinary Node test suite runnable without Bash on PATH ([pm-hypothesis-github-b1aca04cba32-37](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-github-b1aca04cba32-37.toon))

### Closed

- Closed: Daily gated issue sync is failing ([pm-hypothesis-github-b1aca04cba32-61](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-github-b1aca04cba32-61.toon))

### Dependencies

- Bump the dependencies group with 2 updates ([#73](https://github.com/unbraind/pm-hypothesis/pull/73))
- Bump the codeql-action group with 2 updates ([#68](https://github.com/unbraind/pm-hypothesis/pull/68))

## 2026.11.26 - 2026-11-26

### Dependencies

- Bump unbraind/pm-ops/.github/workflows/daily-release.yml ([#59](https://github.com/unbraind/pm-hypothesis/pull/59))
- Bump the codeql-action group with 2 updates ([#58](https://github.com/unbraind/pm-hypothesis/pull/58))

## 2026.11.25 - 2026-11-25

### Other

- Adopt pm-cli 2026.11.24 host-aligned SDK behaviour ([pm-hypothesis-sdk-host-alignment-1122](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/chores/pm-hypothesis-sdk-host-alignment-1122.toon))

## 2026.11.23 - 2026-11-23

### Dependencies

- Bump unbraind/pm-ops/.github/workflows/daily-release.yml ([#52](https://github.com/unbraind/pm-hypothesis/pull/52))
- Bump unbraind/pm-github/.github/workflows/pm-github-sync.yml ([#51](https://github.com/unbraind/pm-hypothesis/pull/51))

## 2026.11.20 - 2026-11-20

No changes.

## 2026.11.19 - 2026-11-19

### Added

- Matrix investigation context ([pm-hypothesis-matrix](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/features/pm-hypothesis-matrix.toon))
- Next investigation context ([pm-hypothesis-next](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/features/pm-hypothesis-next.toon))
- Resume investigation context ([pm-hypothesis-resume](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/features/pm-hypothesis-resume.toon))
- Safety investigation context ([pm-hypothesis-safety](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/features/pm-hypothesis-safety.toon))

### Fixed

- Keep sync changelog regeneration consistent with the release gate ([pm-hypothesis-sync-changelog](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-sync-changelog.toon))
- Interrupted open cannot recover after an unrelated edit changes the initialization precondition ([pm-hypothesis-concurrency](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-concurrency.toon))
- Public SDK output escaping changes exact observation keys and values ([pm-hypothesis-records](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-records.toon))

### Other

- Adopt SDK whole-envelope output fitting ([pm-hypothesis-sdk-envelope-fitter](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/chores/pm-hypothesis-sdk-envelope-fitter.toon))
- Standardize the release gate on owner approval with a daily release schedule ([pm-hypothesis-d9dg](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/tasks/pm-hypothesis-d9dg.toon))
- Apply Fleet CI v2 quick and deep tiers ([pm-hypothesis-ci-v2](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/tasks/pm-hypothesis-ci-v2.toon))

### Dependencies

- Bump eslint ([#43](https://github.com/unbraind/pm-hypothesis/pull/43))
- Bump @unbrained/pm-cli ([#42](https://github.com/unbraind/pm-hypothesis/pull/42))
- Bump @babel/eslint-parser ([#40](https://github.com/unbraind/pm-hypothesis/pull/40))
- Bump the pm-toolchain group with 2 updates ([#39](https://github.com/unbraind/pm-hypothesis/pull/39))

## 2026.10.25 - 2026-10-25

### Added

- Matrix investigation context ([pm-hypothesis-matrix](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/features/pm-hypothesis-matrix.toon))
- Next investigation context ([pm-hypothesis-next](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/features/pm-hypothesis-next.toon))
- Resume investigation context ([pm-hypothesis-resume](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/features/pm-hypothesis-resume.toon))
- Safety investigation context ([pm-hypothesis-safety](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/features/pm-hypothesis-safety.toon))

### Fixed

- Interrupted open cannot recover after an unrelated edit changes the initialization precondition ([pm-hypothesis-concurrency](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-concurrency.toon))
- Public SDK output escaping changes exact observation keys and values ([pm-hypothesis-records](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-records.toon))
- Keep sync changelog regeneration consistent with the release gate ([pm-hypothesis-sync-changelog](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/issues/pm-hypothesis-sync-changelog.toon))

### Other

- Apply Fleet CI v2 quick and deep tiers ([pm-hypothesis-ci-v2](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/tasks/pm-hypothesis-ci-v2.toon))
- Adopt SDK whole-envelope output fitting ([pm-hypothesis-sdk-envelope-fitter](https://github.com/unbraind/pm-hypothesis/blob/main/.agents/pm/chores/pm-hypothesis-sdk-envelope-fitter.toon))
