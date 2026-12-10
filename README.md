# Expenses

A small expense tracker that runs in the browser and installs on a phone's home screen.

Your expenses are stored only in the browser on your own device (localStorage). There is no server and no account, and nothing is sent anywhere. This repository holds the app's code only.

To keep a copy of your data, use Settings, then Export backup.

Files:

- `index.html` is the whole app.
- `manifest.json` gives the app its name, colours and icon when installed.
- `sw.js` keeps a copy of the app's files on the phone so it opens offline. Raise `VERSION` in it after each change.
- `icon-*.png` and `apple-touch-icon.png` are the icons.
