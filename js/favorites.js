// Favorites page: list saved activities and let the user remove them.

const favoritesList = document.getElementById("favorites-list");
const favoritesEmpty = document.getElementById("favorites-empty");

function showFavorites() {
  renderActivityList(favoritesList, favoritesEmpty, getFavorites(), removeFavorite);
}

function removeFavorite(activity) {
  const remaining = loadList(FAVORITES_KEY).filter(
    (favorite) => !sameName(favorite.name, activity.name)
  );
  saveList(FAVORITES_KEY, remaining);
  showFavorites();
}

// "pageshow" runs on every visit, including when the user comes back
// with the browser's Back or Forward button.
window.addEventListener("pageshow", showFavorites);
