// CREATE AND DISPLAY attraction cards, including the saved-items page.
import { places } from "./data.js";
import { getFavourites, updateFavouriteCounts, refreshFavouriteButtons } from "./favourites.js";

export function makeCard(id, removable = false) {
  const place = places[id];
  if (!place) return document.createDocumentFragment();
  const article = document.createElement("article");
  article.className = "place-card";
  const img = document.createElement("img");
  img.src = place.image; img.alt = place.alt; img.loading = "lazy";
  const body = document.createElement("div"); body.className = "card-body";
  const tag = document.createElement("span"); tag.className = "tag"; tag.textContent = place.category;
  const title = document.createElement("h2"); title.textContent = place.name;
  const desc = document.createElement("p"); desc.textContent = place.description;
  const location = document.createElement("p"); location.className = "location"; location.textContent = "⌖ " + place.location;
  const actions = document.createElement("div"); actions.className = "card-actions";
  const details = document.createElement("a"); details.className = "btn btn-small btn-primary"; details.href = "details.html?id=" + encodeURIComponent(id); details.textContent = "View details";
  actions.append(details);
  if (removable) {
    const remove = document.createElement("button");
    remove.type = "button"; remove.className = "btn btn-small btn-secondary favourite-remove";
    remove.dataset.removeFavourite = id; remove.textContent = "Remove";
    actions.append(remove);
  }
  body.append(tag, title, desc, location, actions); article.append(img, body);
  return article;
}

export function renderFavourites() {
  const list = document.getElementById("favourites-list");
  const empty = document.getElementById("empty-favourites");
  if (!list || !empty) return;
  const saved = getFavourites();
  list.replaceChildren();
  saved.forEach(id => list.append(makeCard(id, true)));
  empty.hidden = saved.length > 0;
  list.hidden = saved.length === 0;
  updateFavouriteCounts();
  refreshFavouriteButtons();
}
