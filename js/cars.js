import { getCars } from "./api.js";
import { createCarColumn } from "./car-view.js";

const pageSize = 6;
const filterForm = document.querySelector("#catalog-filter-form");
const priceFilter = document.querySelector("#catalog-price-filter");
const sortSelect = document.querySelector("#catalog-sort");
const catalogGrid = document.querySelector("#catalog-grid");
const catalogCount = document.querySelector("#catalog-count");
const stockCount = document.querySelector("#stock-count");
const emptyState = document.querySelector("#catalog-empty");
const loadingPanel = document.querySelector("#catalog-loading");
const errorPanel = document.querySelector("#catalog-error");
const loadMorePanel = document.querySelector("#catalog-load-more");
const loadMoreButton = document.querySelector("#load-more-cars");
const loadMoreSpinner = document.querySelector("#load-more-spinner");
const catalogProgress = document.querySelector("#catalog-progress");
let loadedCars = [];
let hasMoreCars = false;
let filterTimer;

const getSelectedValues = (selector) => {
  return Array.from(document.querySelectorAll(`${selector}:checked`)).map((input) => input.value);
};

const getQueryParameters = (offset) => {
  const parameters = new URLSearchParams({
    limit: String(pageSize + 1),
    offset: String(offset),
  });

  getSelectedValues(".brand-filter").forEach((brand) => parameters.append("brand", brand));
  getSelectedValues(".fuel-filter").forEach((fuel) => parameters.append("fuel", fuel));

  if (priceFilter.value) {
    parameters.set("max_price", priceFilter.value);
  }

  return parameters;
};

const getSortedCars = () => {
  const cars = [...loadedCars];

  if (sortSelect.value === "price-low") {
    cars.sort((first, second) => first.price - second.price);
  } else if (sortSelect.value === "price-high") {
    cars.sort((first, second) => second.price - first.price);
  } else if (sortSelect.value === "newest") {
    cars.sort((first, second) => second.model_year - first.model_year);
  }

  return cars;
};

const renderCatalog = () => {
  const sortedCars = getSortedCars();
  catalogGrid.replaceChildren(...sortedCars.map((car) => createCarColumn(car)));
  catalogCount.textContent = `${sortedCars.length} ${sortedCars.length === 1 ? "car" : "cars"}`;
  stockCount.textContent = sortedCars.length;
  catalogProgress.textContent = `Showing ${sortedCars.length} vehicles`;
  emptyState.classList.toggle("d-none", sortedCars.length !== 0);
  loadMorePanel.classList.toggle("d-none", !hasMoreCars || sortedCars.length === 0);
};

const loadCars = async (reset = false) => {
  loadingPanel.classList.remove("d-none");
  errorPanel.classList.add("d-none");
  loadMoreButton.disabled = true;
  loadMoreSpinner.classList.remove("d-none");

  try {
    const offset = reset ? 0 : loadedCars.length;
    const responseCars = await getCars(getQueryParameters(offset));
    hasMoreCars = responseCars.length > pageSize;
    const nextCars = responseCars.slice(0, pageSize);
    loadedCars = reset ? nextCars : [...loadedCars, ...nextCars];
    renderCatalog();
  } catch (error) {
    if (reset) {
      loadedCars = [];
      renderCatalog();
    }
    errorPanel.classList.remove("d-none");
  } finally {
    loadingPanel.classList.add("d-none");
    loadMoreButton.disabled = false;
    loadMoreSpinner.classList.add("d-none");
  }
};

filterForm.addEventListener("input", () => {
  window.clearTimeout(filterTimer);
  filterTimer = window.setTimeout(() => loadCars(true), 250);
});

filterForm.addEventListener("reset", () => {
  window.setTimeout(() => loadCars(true));
});

sortSelect.addEventListener("change", renderCatalog);
loadMoreButton.addEventListener("click", () => loadCars());

catalogGrid.replaceChildren();
loadCars(true);
