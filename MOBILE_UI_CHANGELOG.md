# YASIN'S MOTION — Mobile UI Fix

## What changed
- Added a fixed bottom navigation for narrow screens: Studio, Assets, Properties.
- Studio view focuses on Canvas/Preview, Scenes, and Timeline.
- Assets view shows the asset library, imports, and templates.
- Properties view shows layer controls, audio mix, and export controls.
- Increased touch target sizes and improved mobile spacing.
- Kept the desktop three-column layout unchanged.
- Bumped the service-worker cache version to v5 so the updated shell can replace the older cached UI.

## Apply the update
Upload/replace the project files in the GitHub repository with the contents of this ZIP, commit the changes, and let the Pages workflow deploy. On the phone, reload the Pages site. If an old installed PWA remains cached, close it and reopen after the service worker updates; if needed, remove the old home-screen shortcut and install again.

## Validation
The inline JavaScript passed `node --check`. This is a source-code update; GitHub deployment and Android APK build still need to be run in the user's GitHub repository.
