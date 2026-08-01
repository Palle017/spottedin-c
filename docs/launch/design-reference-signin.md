# Sign-in / Onboarding Design Reference

Recorded 2026-08-01 from a reference screenshot relayed by another session
(the parent transcript could not be forked, so this is the textual capture).

## Reference screen (visual inspiration only — do not copy Depop branding)

Full-height portrait mobile onboarding/sign-in screen:

- Solid vivid-red background, rounded phone corners
- Small "Skip" link at top-right
- Large empty breathing room
- Centered white brand wordmark
- Centered two-line tagline ("Buy, sell, and discover / preloved fashion")
- Two large white pill buttons: Google and Apple
- Small "or" separator
- Red/transparent outlined pill button for email
- Small Terms of Service / Privacy Policy copy at the bottom

Adapt the layout language for Spotted's own brand (wordmark, palette, copy).

## OPEN DECISION — product owner

Auth provider conflict, unresolved:

- Earlier requirement: **Google, Facebook, or email**
- Reference screenshot: **Google, Apple, or email**

Do not implement Facebook or Apple sign-in until the product owner picks the
set. Google + email are common to both and safe to build first.
