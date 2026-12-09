# State
Updated: 2026-12-09 by Claude (Opus 5.5)

## Now

0.6.3 is released: the fleet "current and consistent" pass. That covers updater 6.0, Composer resolving on `config.platform.php` 8.2, `@wordpress/scripts` 37 with the Jest suite kept through `test-unit-jest`, PHPStan at level 6 with a one-error baseline in CI, the fleet `.distignore` and `.gitattributes`, and the PHP moved out of `src/` into `inc/`. 39 production sites ran 0.6.2 and update from the tag.

## Next

- Nothing queued.

## Blocked / waiting on

- `hamcrest/hamcrest-php` is held at 2.1: mockery 1.6.15 allows 3, a transitive major not approved in the fleet plan.
- 7 dev-only Dependabot alerts (glob, minimatch, js-yaml, smol-toml, katex) come from the wp-scripts 37 and Jest 30 chains. They clear when those packages move.

## Verify

- `zsh ~/Plugins/.agents/audit.sh mai-popups` prints only the plugin name, apart from the npm dev advisories and the Babel majors the Jest setup pins (same as mai-auth).
- In a throwaway copy with a dev install: `vendor/bin/pest` (43 tests), `composer stan` (no errors), on PHP 8.2 and 8.4.
- `npm ci && npm run test:unit` (13 tests) and `npm run build`.
- `php <deployable-guard v1>/bin/deployable-guard check --root=.` prints OK.
- Smoke test: unpack `git archive develop` into a local site's plugins folder with Mai Engine (which bundles ACF Pro). Popup ids must start `mai-popup-` for `#mai-popup-…` links to open them, and the repeat cookie only applies to time and scroll triggers.

## Gotchas

- The block is an ACF block (`acf/mai-popup`), so ACF Pro must be active for it to register.
- Layout: `src/` holds only the wp-scripts sources (`src/js`, `src/css`). PHP lives in `inc/`: PSR-4 `Mai\Popups\` maps to `inc/classes/`, and the main file includes every top-level `inc/*.php`.
- The fleet `.gitattributes` lets `src/css` and `patchwork.json` into the update zipball. Both are harmless.
- PHPStan stubs for ACF and the runtime constants live in `tests/stubs/`, listed under `scanFiles`. Never put stubs in a shipped directory.
- `wp-scripts test-unit-js` runs Vitest since wp-scripts 37. The JS suite is Jest: keep `test-unit-jest --config jest.config.js`.
- `patchwork.json` (Brain Monkey's `strtotime` redefinition) must stay at the repo root for the Pest suite.
- A dev `composer install` writes dev packages into `vendor/composer/installed.json`. Run `composer install --no-dev && composer dump-autoload --no-dev` before committing vendor.
