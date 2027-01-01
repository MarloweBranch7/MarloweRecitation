# Recitation

A poetry memorization app for iPhone and the web. It is plain HTML with no build step.

## Publish
Settings > Pages > Deploy from a branch > `main`, folder `/ (root)`.

## Install on iPhone
Open the page in Safari, then Share > Add to Home Screen. Turn on Sync from inside
the installed app, because it keeps its own storage, separate from Safari's.

## Sync
Added poems are stored on the device. To share them between devices, open **Sync** in the
app and follow the steps there. Poems go to `poems.json` in a private repository you own,
and the token stays on each device. Never commit the token.
