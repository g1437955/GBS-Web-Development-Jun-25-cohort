
// FILTER ITEMS: return attractions matching the selected category.
export function filterItems(cards, category) {
  const selectedCategory = (category || "all")
    .trim()
    .toLowerCase();

  return cards.filter(card => {
    const cardCategory = (card.dataset.category || "")
      .trim()
      .toLowerCase();

    return selectedCategory === "all" ||
           cardCategory === selectedCategory;
  });
}
