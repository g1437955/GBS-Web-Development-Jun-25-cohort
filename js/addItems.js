// ADD ITEMS: save an attraction to the visitor's favourites list.
import { toggleFavourite, refreshFavouriteButtons } from "./favourites.js";

export function setupAddItems() {
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-favourite]");
    if (!button) return;
    toggleFavourite(button.dataset.favourite);
  });
  refreshFavouriteButtons();
}
