import { getCars, getFeaturedCars } from "./api.js";
import { createCarColumn } from "./car-view.js";

const filterForm = document.querySelector("#car-filter-form");
const brandFilter = document.querySelector("#brand-filter");
const priceFilter = document.querySelector("#price-filter");
const carsGrid = document.querySelector("#cars-grid");
const loadingPanel = document.querySelector("#cars-loading");
const errorPanel = document.querySelector("#cars-error");
const emptyState = document.querySelector("#cars-empty");

const displayCars = (cars) => {
  carsGrid.replaceChildren(...cars.map((car) => createCarColumn(car, "h3")));
  emptyState.classList.toggle("d-none", cars.length !== 0);
};

const loadCars = async (useFilters = false) => {
  loadingPanel.classList.remove("d-none");
  errorPanel.classList.add("d-none");

  try {
    if (useFilters) {
      const parameters = new URLSearchParams({ limit: "3", offset: "0" });

      if (brandFilter.value) {
        parameters.set("brand", brandFilter.value);
      }
      if (priceFilter.value) {
        parameters.set("max_price", priceFilter.value);
      }

      displayCars(await getCars(parameters));
    } else {
      displayCars(await getFeaturedCars(3));
    }
  } catch (error) {
    carsGrid.replaceChildren();
    emptyState.classList.add("d-none");
    errorPanel.classList.remove("d-none");
  } finally {
    loadingPanel.classList.add("d-none");
  }
};

filterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  loadCars(true);
});

loadCars();
