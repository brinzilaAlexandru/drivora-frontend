const priceFormatter = new Intl.NumberFormat("en-BE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat("en-BE");

const escapeHtml = (value) => {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
};

const getImageSource = (imageUrl) => {
  if (/^https?:\/\//i.test(imageUrl)) {
    return imageUrl;
  }

  return `./${imageUrl.replace(/^\.\//, "")}`;
};

export const createCarColumn = (car, headingLevel = "h2") => {
  const column = document.createElement("div");
  column.className = "col-md-6 col-xl-4 catalog-car";
  column.dataset.brand = car.brand;
  column.dataset.fuel = car.fuel;
  column.dataset.price = car.price;
  column.dataset.year = car.model_year;

  column.innerHTML = `
    <article class="card car-card h-100">
      <div class="car-image-wrapper">
        <img src="${escapeHtml(getImageSource(car.image_url))}" class="card-img-top" alt="${escapeHtml(`${car.brand} ${car.model}`)}">
        <span class="badge car-status">Available</span>
      </div>
      <div class="card-body">
        <div class="car-title-row">
          <div>
            <p class="car-brand">${escapeHtml(car.brand)}</p>
            <${headingLevel} class="card-title">${escapeHtml(car.model)}</${headingLevel}>
          </div>
          <p class="car-price">${priceFormatter.format(car.price)}</p>
        </div>
        <ul class="car-specs" aria-label="${escapeHtml(`${car.brand} ${car.model} specifications`)}">
          <li>${car.model_year}</li>
          <li>${escapeHtml(car.fuel)}</li>
          <li>${numberFormatter.format(car.mileage)} km</li>
        </ul>
        <a class="btn btn-outline-primary w-100" href="test-drive.html?car=${encodeURIComponent(car.id)}">Request a test drive</a>
      </div>
    </article>
  `;

  return column;
};
