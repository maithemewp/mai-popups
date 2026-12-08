# State
Updated: 2026-12-08 by Claude (Opus 5.5)

## Now

0.6.2 is released (PUC 6.0 landed on `develop` after it). `develop` carries the fleet "current and consistent" pass: Composer resolves on `config.platform.php` 8.2 (the `Requires PHP` header), Pest stays on 3 (the newest that resolves on 8.2), `@wordpress/scripts` 37 with the Jest suite kept through `test-unit-jest`, PHPStan moved to `phpstan.neon.dist` at level 6 with a one-error baseline and a CI workflow, the fleet exclusion list in `.distignore`, and the PHP moved out of `src/` to the scaffold layout (classes in `inc/classes/`, the procedural shim in `inc/functions.php`). `.gitattributes` keeps its own older list for now (see Blocked).

## Next

- Patch release when Mike approves it (Group B walk in the fleet plan).

## Blocked / waiting on

- `hamcrest/hamcrest-php` is held at 2.1: mockery 1.6.15 allows 3, a transitive major not approved in the fleet plan.
- `.gitattributes` is held on its pre-pass list, which keeps `/src/css` and `patchwork.json` out of the update zipball; the fleet file covers `/src/js` but not those two. Waiting on Mike: adopt the fleet file (those then ship) or keep the extra lines. Until then the zipball also carries `STATE.md`, `phpstan.neon.dist`, `phpstan-baseline.neon`, `jest.config.js`, `.distignore` and `.github/`.

## Verify

- `zsh ~/Plugins/.agents/audit.sh mai-popups` prints only the plugin name, apart from `.gitattributes drifted` (held, above) and the npm dev advisories that wp-scripts 37 and Jest 30 pin.
- In a throwaway copy with a dev install: `vendor/bin/pest` (43 tests), `composer stan` (no errors), on PHP 8.2 and 8.4.
- `npm ci && npm run test:unit` (13 tests) and `npm run build`.
- `php <deployable-guard v1>/bin/deployable-guard check --root=.` prints OK.

## Gotchas

- The block is an ACF block (`acf/mai-popup`), so ACF Pro must be active for it to register.
- Layout: `src/` holds only the wp-scripts sources (`src/js`, `src/css`). PHP lives in `inc/`: PSR-4 `Mai\Popups\` maps to `inc/classes/`, and the main file includes every top-level `inc/*.php`.
- PHPStan stubs for ACF and the runtime constants live in `tests/stubs/`, listed under `scanFiles`. Never put stubs in a shipped directory.
- `wp-scripts test-unit-js` runs Vitest since wp-scripts 37. The JS suite is Jest: keep `test-unit-jest --config jest.config.js`.
- `patchwork.json` (Brain Monkey's `strtotime` redefinition) must stay at the repo root for the Pest suite. The fleet `.distignore` does not list it, so it ships; it is harmless.
- A dev `composer install` writes dev packages into `vendor/composer/installed.json`. Run `composer install --no-dev && composer dump-autoload --no-dev` before committing vendor.
