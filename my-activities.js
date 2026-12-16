// My activities page: add activities to the picker and remove them.

const addForm = document.getElementById("add-form");
const nameInput = document.getElementById("activity-name");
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

  myActivities.push({
    name: name,
    time: choices.get("time"),
    energy: [choices.get("energy")],
    outdoor: choices.has("outdoor"), // a checkbox is only included when checked
  });

  if (!saveList(MY_ACTIVITIES_KEY, myActivities)) {
    showMessage("Your browser couldn't save this activity.", true);
    return;
  }

  nameInput.value = "";
  showMessage(`Added "${name}".`, false);
  showMyActivities();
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
