// My activities page: add activities to the picker and remove them.

const addForm = document.getElementById("add-form");
const nameInput = document.getElementById("activity-name");
const favoriteCheckbox = document.getElementById("add-to-favorites");
const formMessage = document.getElementById("form-message");
const myList = document.getElementById("my-list");
const myEmpty = document.getElementById("my-empty");

function showMyActivities() {
  renderActivityList(myList, myEmpty, loadList(MY_ACTIVITIES_KEY), removeMyActivity);
}

function showMessage(text, isError) {
  formMessage.textContent = text;
  formMessage.classList.toggle("error", isError);
  nameInput.setAttribute("aria-invalid", String(isError));
}

function addMyActivity(event) {
  event.preventDefault(); // stay on the page instead of reloading

  const name = nameInput.value.trim();
  const choices = new FormData(addForm);
  const myActivities = loadList(MY_ACTIVITIES_KEY);
  const alreadyExists = [...builtInActivities, ...myActivities].some(
    (activity) => sameName(activity.name, name)
  );

  if (name === "") {
    showMessage("Enter a name for the activity.", true);
    nameInput.focus();
    return;
  }
  if (alreadyExists) {
    showMessage("That activity is already in the picker.", true);
    nameInput.focus();
    return;
  }

  const newActivity = {
    name: name,
    time: choices.get("time"),
    energy: [choices.get("energy")],
    outdoor: choices.get("place") === "outdoors",
  };
  myActivities.push(newActivity);

  if (!saveList(MY_ACTIVITIES_KEY, myActivities)) {
    showMessage("Your browser couldn't save this activity.", true);
    return;
  }

  if (!favoriteCheckbox.checked) {
    showMessage(`Added "${name}".`, false);
  } else if (addToFavorites(newActivity)) {
    showMessage(`Added "${name}" and saved it to your favorites.`, false);
  } else {
    showMessage(`Added "${name}", but your browser couldn't save it to your favorites.`, true);
  }

  nameInput.value = "";
  favoriteCheckbox.checked = false;
  showMyActivities();
}

// Returns false if the browser couldn't save it.
function addToFavorites(activity) {
  // Replace any favorite with the same name so it isn't listed twice.
  const others = loadList(FAVORITES_KEY).filter(
    (favorite) => !sameName(favorite.name, activity.name)
  );
  return saveList(FAVORITES_KEY, [...others, activity]);
}

function removeMyActivity(activity) {
  const remaining = loadList(MY_ACTIVITIES_KEY).filter(
    (mine) => !sameName(mine.name, activity.name)
  );
  saveList(MY_ACTIVITIES_KEY, remaining);
  showMessage("", false);
  showMyActivities();
}

addForm.addEventListener("submit", addMyActivity);
showMyActivities();
