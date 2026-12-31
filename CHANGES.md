# Changelog

## 0.6.4 (12/31/26)
* Fixed: On PHP older than 8.2 the plugin now turns itself off with a notice in the Dashboard, instead of taking the whole site down.

## 0.6.3 (12/9/26)
* Changed: Updated the plugin updater to version 6.0.
* Changed: Rebuilt the scripts and styles with `@wordpress/scripts` 37.
* Changed: [Developers] The PHP now lives in `inc/`, with the classes in `inc/classes/`.

## 0.6.2 (9/21/26)
* Fixed: Blocks inside a popup lost their stylesheets and scripts on WordPress 6.9+, so a cover block in a popup rendered unstyled unless the same block appeared elsewhere on the page (#13).

## 0.6.1 (6/17/26)
* Added: Non-modal popups (bars, slide-ins, corners) are announced to screen readers via a polite live region when they appear, since they intentionally don't take focus (#11).
* Fixed: A closed popup no longer renders an invisible, full-frame overlay that blocked clicks across the page — its own trigger link and any other links/buttons stopped working whenever a popup was present (#10). Popup framing now applies only while the popup is open.
* Fixed: Non-modal popups no longer steal keyboard focus when they open; focus stays where the visitor was, so a reader or typist isn't yanked to the close button (#11).
* Fixed: Clicking an in-page anchor (e.g. a "jump to section" link) inside a popup now closes the popup and lands the visitor on that section — previously a modal stayed open covering the target, and closing afterward bounced focus back to the trigger and scrolled back up (#12).

## 0.6.0 (6/16/26)
* Added: Accessible modal popups using the native `<dialog>` element (native focus trap, inert background, Escape to close, and `::backdrop` for centered modals).
* Added: New "Disable closing" setting to disable the close button and disable clicking the overlay to close. This requires a link or button with `mai-popup-close` class in order to close the popup.
* Added: PHP test suite (Pest) and static analysis (PHPStan); modernized to PHP 8.2 with namespaced classes.
* Added: Screen readers now get an accessible name for each popup (from its first heading), and focus moves into the dialog when it opens.
* Changed: Popup styles and scripts now load via the standard WordPress script/style queue from a built bundle.
* Changed: Hardened popup attribute output escaping; the repeat cookie now uses the Secure flag over HTTPS.
* Changed: Body scroll is now locked via CSS only while a modal popup is open.
* Changed: Always load popups, even if cookied, so manual links work.
* Changed: The Repeat setting now accepts a plain number (treated as days) in addition to `strtotime()` values like "2 weeks", and shows a placeholder with the default.
* Changed: Removed unecessary `render_block` filter.
* Fixed: Multiple open popups and Escape-to-close no longer corrupt the open-popup tracking.
* Fixed: Repeat/cookie expiration now sets a valid expiry date (it was previously producing an invalid date).
* Fixed: Popups no longer fail to close when no CSS animation is defined.
* Fixed: Focus returns to the triggering element when a popup closes.
* Fixed: Duplicating a popup block now generates a unique anchor link (#5).
* Fixed: Close button stays visible on tall popups while scrolling on mobile (#7).
* Fixed: The close button no longer submits a form placed inside the popup.
* Fixed: Scroll-triggered popups now fire reliably on short pages and on themes without a `<main>` element.
* Fixed: Manually opening a popup via a link no longer suppresses its later automatic display.
* Fixed: Timed/Scroll popups were not available after closed (cookied) even if it's set to manually launch via a manual link.

## 0.5.3 (12/21/23)
* Fixed: Distance was value removing trailing zero and using wrong value.

## 0.5.2 (11/28/23)
* Fixed: Compatibility with WP 6.4, changing has-link- to has-links- class name to avoid conflict.
* Fixed: PHP warning if distance or delay is null.

## 0.5.1 (11/27/23)
* Changed: Updated the updater.

## 0.5.0
* Added: Background and text color settings.
* Added: Padding setting to control spacing around content without relying on a nested Group block.
* Changed: Updated the updater.
* Changed: Popup defaults are now used to populate block setting defaults.
* Fixed: Popup markup was occasionally being duplicated in the page source in some configurations.

## 0.4.1
* Fixed: Caching was allowing popups to repeat even though they were already viewed/closed.

## 0.4.0
* Added: New setting to always repeat popup for roles, regardless of repeat/cookie setting.
* Changed: Cookie from SameSite 'Strict' to 'Lax'.
* Fixed: Shortcodes not parsing in block content.
* Fixed: Deprecated required parameter after not required param in function.

## 0.3.5
* Fixed: Editor placeholder element when adding new block.

## 0.3.4
* Fixed: Allow custom classes on popups.

## 0.3.3
* Fixed: Triggered popups not launching if link has nested HTML.
* Fixed: Double slash in asset urls.

## 0.3.2
* Fixed: Popup taller than screen on mobile in some instances.

## 0.3.1
* Fixed: Popup wider than screen on mobile in some instances.

## 0.3.0
* Changed: Converted to `<dialog>` element for native functionality and better accessibility.

## 0.2.3
* Added: Allow any popup to be closed with mai-popup-close class on any element inside the popup.

## 0.2.2
Initial beta release, ready for testing.
