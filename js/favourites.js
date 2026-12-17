// Shared favourites storage and button-state functions.
import { places } from "./data.js";

export const STORAGE_KEY = "discoverDhakaFavourites";

export function getFavourites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.filter(id => places[id]) : [];
  } catch (error) {
    return [];
  }
}

export function saveFavourites(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  updateFavouriteCounts();
}

export function updateFavouriteCounts() {
  const total = getFavourites().length;
  document.querySelectorAll("[data-favourite-count]").forEach(el => el.textContent = total);
  const totalEl = document.getElementById("favourite-total");
  if (totalEl) totalEl.textContent = total;
}

export function toggleFavourite(id) {
  if (!places[id]) return;
  const saved = getFavourites();
  const updated = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
  saveFavourites(updated);
  refreshFavouriteButtons();
  document.dispatchEvent(new CustomEvent("favouritesChanged"));
}

export function removeFavourite(id) {
  if (!places[id]) return;
  saveFavourites(getFavourites().filter(item => item !== id));
  refreshFavouriteButtons();
  document.dispatchEvent(new CustomEvent("favouritesChanged"));
}

export function refreshFavouriteButtons() {
  const saved = getFavourites();
  document.querySelectorAll("[data-favourite]").forEach(button => {
    const active = saved.includes(button.dataset.favourite);
    button.setAttribute("aria-pressed", String(active));
    button.textContent = active ? "♥ Saved" : "♡ Add to favourites";
    button.classList.toggle("is-saved", active);
  });
}
