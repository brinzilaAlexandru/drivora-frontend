const preferredDateInput = document.querySelector("#preferred-date");
const carSelect = document.querySelector("#car-select");

if (preferredDateInput) {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  preferredDateInput.min = today.toISOString().split("T")[0];
}

if (carSelect) {
  const selectedCar = new URLSearchParams(window.location.search).get("car");
  const matchingOption = Array.from(carSelect.options).some((option) => option.value === selectedCar);

  if (selectedCar && matchingOption) {
    carSelect.value = selectedCar;
  }
}
