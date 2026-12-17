// DELETE ITEMS: remove a saved attraction from the favourites page.
import { removeFavourite } from "./favourites.js";

export function setupDeleteItems() {
  const list = document.getElementById("favourites-list");
  if (!list) return;
  list.addEventListener("click", event => {
    const button = event.target.closest("[data-remove-favourite]");
    if (button) removeFavourite(button.dataset.removeFavourite);
  });
}
