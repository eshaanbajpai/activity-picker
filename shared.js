// Functions used by more than one page.

const FAVORITES_KEY = "activityPicker.favorites";
const MY_ACTIVITIES_KEY = "activityPicker.myActivities";

// Read a saved list. Returns an empty list if nothing is saved
// or the saved data can't be read.
function loadList(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

// Save a list. Returns false if the browser refuses (for example,
// when storage is full or turned off).
function saveList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

// Compare names without caring about capitals or extra spaces.
function sameName(a, b) {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

// The built-in activities plus any the user added.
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

// "indoors" or "outdoors"
function getPlace(activity) {
  return activity.outdoor ? "outdoors" : "indoors";
}

// Example: "10 minutes, low or medium energy, outdoors"
function describeActivity(activity) {
  return `${activity.time}, ${activity.energy.join(" or ")} energy, ${getPlace(activity)}`;
}

// Fill a <ul> with activities, each with a Remove button.
// If there are none, show the "empty" message instead.
function renderActivityList(listElement, emptyElement, activities, onRemove) {
  listElement.replaceChildren();
  listElement.hidden = activities.length === 0;
  emptyElement.hidden = activities.length > 0;

  for (const activity of activities) {
    const item = document.createElement("li");
    const text = document.createElement("div");
    const name = document.createElement("p");
    const details = document.createElement("p");
    const removeButton = document.createElement("button");

    // textContent (not innerHTML) keeps anything a user typed as plain text.
    name.className = "activity-name";
    name.textContent = activity.name;
    details.className = "details";
    details.textContent = describeActivity(activity);

    removeButton.type = "button";
    removeButton.className = "button small";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${activity.name}`);
    removeButton.addEventListener("click", () => onRemove(activity));

    text.append(name, details);
    item.append(text, removeButton);
    listElement.append(item);
  }
}
