# Activity Picker

A small website that answers "What should I do right now?" Tell it how much time and energy you have, and it suggests one activity at random. The built-in activities are all things Purdue students can do in their residence hall, on campus or nearby in West Lafayette and Lafayette.

Built with plain HTML, CSS and JavaScript. There is nothing to install and no build step.

## Features

- Suggests a random activity that matches your time and energy
- Offers another suggestion without repeating the one on screen, when there is more than one match
- Saves favorites, and can pick from them first
- Can show indoor activities, outdoor activities or both
- Lets you add your own activities, which join the built-in list and can be saved as favorites
- Works on desktop and mobile

## Run it

Open `index.html` in a browser.

Some browsers treat each local file as a separate site, so favorites may not carry over between pages. If that happens, run a local server from this folder:

```
python3 -m http.server
```

Then go to http://localhost:8000.

## Files

| Location | What's there |
|---|---|
| `index.html` | The picker (home page) |
| `all-activities.html` | Every activity, grouped by time |
| `favorites.html` | Saved activities |
| `my-activities.html` | The form and list for your own activities |
| `campus-guide.html`, `hall-guide.html` | More about places and things to do |
| `about.html` | How the site works |
| `css/style.css` | All styling, with colors set at the top |
| `js/activities.js` | The built-in list of activities |
| `js/shared.js` | Functions used by more than one page |
| `js/` | One script for each page that needs it |
| `images/` | Logo (PNG), campus photo (JPG), rolling die (GIF) and link icon (SVG) |

## Add a built-in activity

Add a line to the list in `js/activities.js`:

```js
{ name: "Play tennis with a friend", description: "Find an open court on campus.", time: "1 hour", energy: ["medium", "high"], outdoor: true },
```

- `time` is `"10 minutes"`, `"1 hour"` or `"An afternoon"`.
- `energy` is one or more of `"low"`, `"medium"` and `"high"`.
- Add `outdoor: true` for outdoor activities, and leave it out for indoor ones.

## After changing a .js or .css file

Browsers keep saved copies of these files. Raise the number in `?v=8` in every HTML page so visitors get the new version.

## Android app

The `android` folder wraps this site in an Android app that works offline on Android 8.0 or newer. It copies the site's files when it builds, so there is only one version to edit.

GitHub builds the APK after every push to `main`. Open the **Actions** tab, choose the latest "Build Android APK" run and download `activity-picker-apk`. To build it yourself, open the `android` folder in Android Studio.

## Where data is saved

Favorites and added activities are stored in the browser with `localStorage`. They stay on that device and are deleted if the browsing data is cleared.
