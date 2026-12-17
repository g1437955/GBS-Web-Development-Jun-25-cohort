
// MAIN ENTRY: starts the relevant feature on whichever page is open.
import { updateFavouriteCounts } from "./favourites.js";
import { setupAddItems } from "./addItems.js";
import { setupDeleteItems } from "./deleteItems.js";
import { filterItems } from "./filterItems.js";
import { searchItems } from "./searchItems.js";
import { renderFavourites } from "./renderItems.js";
import { renderDetail } from "./details.js";
import { setupContactForm } from "./contact.js";
import { setupMobileNavigation, setFooterYear } from "./navigation.js";

function setupAttractionControls() {
  const list = document.getElementById("attraction-list");
  if (!list) return;

  const search = document.getElementById("attraction-search");
  const filter = document.getElementById("category-filter");
  const count = document.getElementById("results-count");
  const noResults = document.getElementById("no-results");
  const cards = [...list.querySelectorAll(".attraction-card")];

  if (!search || !filter || cards.length === 0) {
    console.warn("Check the attraction search and filter HTML elements.");
    return;
  }

  function applyFilters() {
    const categoryMatches = filterItems(cards, filter.value);
    const results = searchItems(categoryMatches, search.value);

    cards.forEach(card => {
      card.hidden = !results.includes(card);
    });

    if (count) {
      count.textContent =
        `Showing ${results.length} of ${cards.length} attractions`;
    }

    if (noResults) {
      noResults.hidden = results.length !== 0;
    }
  }

  search.addEventListener("input", applyFilters);
  filter.addEventListener("change", applyFilters);
  applyFilters();
}

document.addEventListener("DOMContentLoaded", () => {
  setFooterYear();
  updateFavouriteCounts();
  setupMobileNavigation();
  setupAddItems();
  setupDeleteItems();
  setupAttractionControls();
  renderDetail();
  renderFavourites();

  document.addEventListener("favouritesChanged", renderFavourites);
  setupContactForm();
});
