// All activities page: list every activity under its time heading.

function addText(parent, className, text) {
  const paragraph = document.createElement("p");
  paragraph.className = className;
  paragraph.textContent = text;
  parent.append(paragraph);
}

for (const list of document.querySelectorAll("[data-time]")) {
  const activities = getAllActivities().filter(
    (activity) => activity.time === list.dataset.time
  );

  for (const activity of activities) {
    const item = document.createElement("li");
    const text = document.createElement("div");
    addText(text, "activity-name", activity.name);
    if (activity.description) {
      addText(text, "activity-description", activity.description);
    }
    addText(text, "details", `${activity.energy.join(" or ")} energy, ${getPlace(activity)}`);
    item.append(text);
    list.append(item);
  }
}

// The lists are filled in after the page loads, so a link such as
// all-activities.html#one-hour has to scroll again to the right place.
if (location.hash.length > 1) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
