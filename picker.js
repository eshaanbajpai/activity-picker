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
// Returns the matches, plus a notice if the favorites couldn't be used.
function getMatches(choices) {
  const allMatches = findMatches(getAllActivities(), choices);
  if (!choices.favoritesFirst) {
    return { matches: allMatches, notice: "" };
  }

  const favorites = getFavorites();
  const favoriteMatches = findMatches(favorites, choices);
  if (favoriteMatches.length > 0) {
    return { matches: favoriteMatches, notice: "" };
  }

  const notice = favorites.length === 0
    ? "You haven't saved any favorites yet, so here's something else."
    : "None of your favorites fit, so here's something else.";
  return { matches: allMatches, notice };
}

// Show text in an element, or hide the element if there is no text.
function showText(id, text) {
  const element = document.getElementById(id);
  element.textContent = text;
  element.hidden = text === "";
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
  const choices = {
    time: formData.get("time"),
    energy: formData.get("energy"),
    favoritesFirst: formData.has("favorites"), // a checkbox is only included when checked
    outdoorOnly: formData.has("outdoor"),
  };
  const { matches, notice } = getMatches(choices);

  if (matches.length === 0) {
    currentActivity = null;
    showPanel(noMatchPanel);
    return;
  }

  currentActivity = pickRandom(matches);

  let note = "";
  if (matches.length === 1) {
    note = choices.favoritesFirst && notice === ""
      ? "This is your only favorite that fits."
      : "This is the only activity that fits.";
  }

  showText("favorites-notice", notice);
  showText("suggestion-name", currentActivity.name);
  showText("suggestion-description", currentActivity.description || "");
  showText("suggestion-details", describeActivity(currentActivity));
  showText("suggestion-note", note);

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
