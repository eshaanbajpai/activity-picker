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

| File | What it does |
|---|---|
| `index.html`, `picker.js` | The picker page |
| `favorites.html`, `favorites.js` | Saved activities |
| `my-activities.html`, `my-activities.js` | The form and list for your own activities |
| `activities.js` | The built-in list of activities |
| `shared.js` | Saving, loading and list display, used by every page |
| `style.css` | All styling, with colors set at the top |

## Add a built-in activity

Add a line to the list in `activities.js`:

```js
{ name: "Play tennis with a friend", description: "Find an open court on campus.", time: "1 hour", energy: ["medium", "high"], outdoor: true },
```

- `time` is `"10 minutes"`, `"1 hour"` or `"An afternoon"`.
- `energy` is one or more of `"low"`, `"medium"` and `"high"`.
- Add `outdoor: true` for outdoor activities, and leave it out for indoor ones.

## After changing a .js or .css file

Browsers keep saved copies of these files. Raise the number in `?v=4` in all three HTML pages so visitors get the new version.

## Where data is saved

Favorites and added activities are stored in the browser with `localStorage`. They stay on that device and are deleted if the browsing data is cleared.
