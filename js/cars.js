const filterForm = document.querySelector("#catalog-filter-form");
const priceFilter = document.querySelector("#catalog-price-filter");
const sortSelect = document.querySelector("#catalog-sort");
const catalogGrid = document.querySelector("#catalog-grid");
const catalogCount = document.querySelector("#catalog-count");
const emptyState = document.querySelector("#catalog-empty");
const loadMorePanel = document.querySelector("#catalog-load-more");
const loadMoreButton = document.querySelector("#load-more-cars");
const loadMoreSpinner = document.querySelector("#load-more-spinner");
const catalogProgress = document.querySelector("#catalog-progress");
const carCards = Array.from(document.querySelectorAll(".catalog-car"));
let extraCarsLoaded = false;

const getSelectedValues = (selector) => {
  return Array.from(document.querySelectorAll(`${selector}:checked`)).map((input) => input.value);
};

const sortCards = (visibleCards) => {
  const sortValue = sortSelect.value;
  const sortedCards = [...visibleCards];

  if (sortValue === "price-low") {
    sortedCards.sort((first, second) => Number(first.dataset.price) - Number(second.dataset.price));
  }

  if (sortValue === "price-high") {
    sortedCards.sort((first, second) => Number(second.dataset.price) - Number(first.dataset.price));
  }

  if (sortValue === "newest") {
    sortedCards.sort((first, second) => Number(second.dataset.year) - Number(first.dataset.year));
  }

  sortedCards.forEach((card) => catalogGrid.append(card));
};

const updateCatalog = () => {
  const selectedBrands = getSelectedValues(".brand-filter");
  const selectedFuelTypes = getSelectedValues(".fuel-filter");
  const maximumPrice = priceFilter.value ? Number(priceFilter.value) : Infinity;
  const filtersActive = selectedBrands.length > 0 || selectedFuelTypes.length > 0 || priceFilter.value !== "";

  const visibleCards = carCards.filter((card) => {
    const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(card.dataset.brand);
    const matchesFuel = selectedFuelTypes.length === 0 || selectedFuelTypes.includes(card.dataset.fuel);
    const matchesPrice = Number(card.dataset.price) <= maximumPrice;
    const isExtraCar = card.classList.contains("catalog-car-extra");
    const canShowExtraCar = extraCarsLoaded || filtersActive || !isExtraCar;
    const isVisible = matchesBrand && matchesFuel && matchesPrice && canShowExtraCar;

    card.classList.toggle("d-none", !isVisible);
    return isVisible;
  });

  sortCards(visibleCards);
  catalogCount.textContent = `${visibleCards.length} ${visibleCards.length === 1 ? "car" : "cars"}`;
  catalogProgress.textContent = `Showing ${visibleCards.length} of ${carCards.length} vehicles`;
  emptyState.classList.toggle("d-none", visibleCards.length !== 0);
  loadMorePanel.classList.toggle("d-none", extraCarsLoaded || filtersActive);
};

loadMoreButton.addEventListener("click", () => {
  loadMoreButton.disabled = true;
  loadMoreSpinner.classList.remove("d-none");

  setTimeout(() => {
    extraCarsLoaded = true;
    loadMoreButton.disabled = false;
    loadMoreSpinner.classList.add("d-none");
    updateCatalog();
  }, 350);
});

filterForm.addEventListener("input", updateCatalog);
filterForm.addEventListener("reset", () => setTimeout(updateCatalog));
sortSelect.addEventListener("change", updateCatalog);
updateCatalog();
