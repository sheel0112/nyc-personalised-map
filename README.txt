NYC Trip Map: phone version
===========================

What's different from the version in Claude
- Shows where you are (blue dot): tap the target button.
- "Places" sorts by distance from you once your location is on.
- Add a place by name: search "Raines Law Room" and pick the result (needs signal).
- Works offline after the first open, including after closing and reopening.
- Places you add and "been here" ticks are saved on that phone only (not shared with Liv's phone).

How to get it on your iPhone (about 5 minutes, free)
It has to be on a web address, because iPhones won't run a downloaded map file from the Files app.

Option A: GitHub Pages
1. On github.com, click New repository, name it (e.g. nyc-map), set it to Public, then Create.
2. Click "uploading an existing file" and drag in ALL the files from this folder (not the folder itself). Commit.
3. Go to Settings > Pages > Build and deployment: Source "Deploy from a branch", Branch "main", folder "/ (root)", then Save.
4. After about a minute your map is at https://YOUR-USERNAME.github.io/nyc-map/

Option B: Netlify Drop
1. Go to app.netlify.com/drop, sign in for free, and drag this whole folder onto the page.
2. It gives you a web address. Rename the site in its settings if you like.

Then on each phone
1. Open the address in Safari, while on wifi.
2. Tap Share, then Add to Home Screen. It opens full-screen like an app.
3. Open it once from the home screen while on wifi so it saves itself for offline use.
4. Tap the target button and allow location. If it says location is off:
   Settings > Privacy & Security > Location Services > Safari Websites > While Using.

Note: anyone with the web address can see the map, including your hotel and bookings.
Give the repo or site a name that's hard to guess.
