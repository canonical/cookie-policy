### 5.0.0 [30-11-2026]
**Breaking** Cookie preferences
- `_cookies_accepted` can now be `functionality.performance`, when a user accepts both. Sites that compare it with a single value must be updated. See [Cookie groups](README.md#cookie-groups).
- `ad_storage`, `ad_user_data` and `ad_personalization` now require Advertising consent instead of Performance. Users who previously saved `performance` are not asked again, and it no longer grants these permissions. `all` still grants everything.
- If using shared cookies, the cookie service must accept the new values, and all sites that share the cookie must be upgraded together.

**Added** Advertising cookies
- Adds an Advertising group in English, Chinese and Japanese.
- Advertising requires Functionality and Performance. Turning it on turns them on, and turning either off turns it off, so accepting Advertising saves `all`.
- Adds an "Accept essential cookies only" button to the banner.

**Updated** Cookie banner and preferences modal
- Updates the design, and the English, Chinese and Japanese copy.
- "Accept all" in the preferences modal turns every switch on before the modal closes, unless the user prefers reduced motion.

**Fix** Saved preferences
- Keeps every selected group when a user accepts more than one, instead of only the last.
- Prevents another choice in the banner, or after "Accept all" in the modal, while a choice is being saved.

**Fix** Accessibility
- Names each preference switch after its group for screen readers.

**Fix** Cookie banner container
- Hides the empty dialog wrapper, which appeared as a small box on the page.

### 4.0.0 [29-10-2026]
**Breaking** Styles for cookie-policy
- The package no longer ships `@font-face` rules for the Ubuntu font. The host page must load the font itself, otherwise the banner falls back to a system font. See [Fonts](README.md#fonts) for how to load it.

### 3.10.0 [06-03-2026]
**Updated** `api.js`
- Point to new api endpoint `/_cookies`

### 3.9.0 [21-01-2026]
**Requires [cookie_service](https://github.com/canonical/canonicalwebteam.cookie-service) flask extension 2.0.0** if using with shared cookies
**Added** `initSharedCookieService()`
- Function to initiate cross-domain cookies intergration from the client side (previously initiated server side). It is toggled with a flag on cookie policy instantiation, `initWithCookieService`.

### 3.8.4 [09-12-2025]
**Updated** JP consent language
- Updates language used for Japanese version of the consent modal, to reflect our use of cross-domain cookies

### 3.8.3 [03-12-2025]
**Updated** Styles for cookie-modal
- Added styles for cookie modal to override custom styles in sites.

### 3.8.2 [03-12-2025]
**Updated** Interim cookie behavior
- Cookie defaults to none when user have not interacted with the cookie notification banner.

### 3.8.1 [28-11-2025]
**Updated** CN consent language
- Updates language used for Chinese version of the consent modal, to reflect our use of cross-domain cookies.

### 3.8.0 [21-11-2025]
**Added** `postUpdatedPreferences()`
- POSTs users cookie preferences to shared cookie service (cookies.canonical.com) providing the application is using the canonicalwebteam.cookies_service package and a connection has been established

### 3.7.5 [25-11-2025]
**Updated** Cookie notification banner
- Enable page interaction with notification banner present

### 3.7.4 [20-11-2025]
**Fix** Cookie banner container
- Remove the vertical scrollbar

### 3.7.3 [18-11-2025]
**Updated** Inline button
- Remove left margin and added bottom margin to override the default inline button styles

### 3.7.2 [18-11-2025]
**Updated** Global body styles
- Remove global body styles from the cookie policy stylesheet

### 3.7.0 [17-11-2025]
**Updated** Cookie popup modernization
- Implement cookie popup notification banner and accordion manager