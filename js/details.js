// DETAILS: display the attraction selected through details.html?id=...
import { places } from "./data.js";
import { refreshFavouriteButtons } from "./favourites.js";

export function renderDetail() {
  const target = document.getElementById("detail-content");
  if (!target) return;
  const id = new URLSearchParams(window.location.search).get("id");
  const place = places[id];
  if (!place) {
    const message = document.createElement("div");
    message.className = "empty-state";
    const heading = document.createElement("h2"); heading.textContent = "Attraction not found";
    const copy = document.createElement("p"); copy.textContent = "Please return to the attractions page and choose a place.";
    const link = document.createElement("a"); link.className = "btn btn-primary"; link.href = "attractions.html"; link.textContent = "Browse attractions";
    message.append(heading, copy, link); target.replaceChildren(message); return;
  }
  const image = document.createElement("img"); image.src = place.image; image.alt = place.alt;
  const copy = document.createElement("div"); copy.className = "detail-copy";
  const tag = document.createElement("span"); tag.className = "tag"; tag.textContent = place.category;
  const title = document.createElement("h2"); title.textContent = place.name;
  const desc = document.createElement("p"); desc.textContent = place.description;
  const facts = document.createElement("div"); facts.className = "detail-facts";
  const location = document.createElement("p"); location.textContent = "Location: " + place.location;
  const tip = document.createElement("p"); tip.textContent = "Visitor tip: " + place.tip;
  facts.append(location, tip);
  const button = document.createElement("button"); button.type = "button"; button.className = "btn btn-primary"; button.dataset.favourite = id;
  copy.append(tag, title, desc, facts, button); target.replaceChildren(image, copy);
  refreshFavouriteButtons();
}
