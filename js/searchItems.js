
// SEARCH ITEMS: return attractions matching a visitor's search phrase.
export function searchItems(cards, searchTerm) {
  const term = (searchTerm || "").trim().toLowerCase();

  if (!term) return cards;

  return cards.filter(card => {
    const searchableText = [
      card.dataset.search || "",
      card.dataset.category || "",
      card.textContent || ""
    ].join(" ").toLowerCase();

    return searchableText.includes(term);
  });
}
