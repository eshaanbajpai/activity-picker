// Picker page: choose a random activity that fits the user's choices.

const form = document.getElementById("picker-form");
const emptyPanel = document.getElementById("empty-panel");
const suggestionPanel = document.getElementById("suggestion-panel");
const noMatchPanel = document.getElementById("no-match-panel");
const anotherButton = document.getElementById("another-button");
const favoriteButton = document.getElementById("favorite-button");

let currentActivity = null;

function getAllActivities() {
  return [...builtInActivities, ...loadList(MY_ACTIVITIES_KEY)];
}

// Use the current version of each favorite, or the saved copy if the
// activity is no longer in the picker.
function getFavorites() {
  const allActivities = getAllActivities();
  return loadList(FAVORITES_KEY).map(
    (favorite) => allActivities.find((activity) => sameName(activity.name, favorite.name)) || favorite
  );
}

// Time, energy and outdoor are strict: an activity must fit all of them.
function findMatches(activities, choices) {
  return activities.filter(
    (activity) =>
      activity.time === choices.time &&
      activity.energy.includes(choices.energy) &&
      (!choices.outdoorOnly || activity.outdoor === true)
  );
}

// Favorites are a preference: use them if any fit, otherwise use everything.
// Returns the matches and a short note to show the user.
function getMatches(choices) {
  if (choices.favoritesFirst) {
    const favoriteMatches = findMatches(getFavorites(), choices);
    if (favoriteMatches.length > 0) {
      const note = favoriteMatches.length === 1 ? "This is your only favorite that fits." : "";
      return { matches: favoriteMatches, note };
    }
  }

  const matches = findMatches(getAllActivities(), choices);
  let note = "";
  if (choices.favoritesFirst) {
    note = "None of your favorites fit, so here's something else.";
  } else if (matches.length === 1) {
    note = "This is the only activity that fits.";
  }
  return { matches, note };
}

// Pick at random, avoiding the activity already on screen when possible.
function pickRandom(matches) {
  const others = matches.filter(
    (activity) => !currentActivity || activity.name !== currentActivity.name
  );
  const pool = others.length > 0 ? others : matches;
  return pool[Math.floor(Math.random() * pool.length)];
}

function showPanel(panel) {
  for (const p of [emptyPanel, suggestionPanel, noMatchPanel]) {
    p.hidden = p !== panel;
  }
}

function suggestActivity() {
  const formData = new FormData(form);
  const { matches, note } = getMatches({
    time: formData.get("time"),
    energy: formData.get("energy"),
    favoritesFirst: formData.has("favorites"), // a checkbox is only included when checked
    outdoorOnly: formData.has("outdoor"),
  });

  if (matches.length === 0) {
    currentActivity = null;
    showPanel(noMatchPanel);
    return;
  }

  currentActivity = pickRandom(matches);

  const description = document.getElementById("suggestion-description");
  document.getElementById("suggestion-name").textContent = currentActivity.name;
  description.textContent = currentActivity.description || "";
  description.hidden = !currentActivity.description;
  document.getElementById("suggestion-details").textContent = describeActivity(currentActivity);

  const noteElement = document.getElementById("suggestion-note");
  noteElement.textContent = note;
  noteElement.hidden = note === "";

  updateFavoriteButton();
  showPanel(suggestionPanel);
}

function isFavorite(activity) {
  return loadList(FAVORITES_KEY).some((favorite) => sameName(favorite.name, activity.name));
}

function updateFavoriteButton() {
  favoriteButton.textContent = isFavorite(currentActivity)
    ? "Remove from favorites"
    : "Save to favorites";
}

function toggleFavorite() {
  const favorites = loadList(FAVORITES_KEY);
  const updated = isFavorite(currentActivity)
    ? favorites.filter((favorite) => !sameName(favorite.name, currentActivity.name))
    : [...favorites, currentActivity];

  if (saveList(FAVORITES_KEY, updated)) {
    updateFavoriteButton();
  } else {
    favoriteButton.textContent = "Couldn't save";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stay on the page instead of reloading
  suggestActivity();
});
anotherButton.addEventListener("click", suggestActivity);
favoriteButton.addEventListener("click", toggleFavorite);
