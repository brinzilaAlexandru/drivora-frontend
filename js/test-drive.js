import { createTestDrive, getCars } from "./api.js";

const form = document.querySelector("#test-drive-form");
const preferredDateInput = document.querySelector("#preferred-date");
const preferredTimeInput = document.querySelector("#preferred-time");
const carSelect = document.querySelector("#car-select");
const submitButton = document.querySelector("#submit-request");
const successPanel = document.querySelector("#request-success");
const errorPanel = document.querySelector("#request-error");

const setMinimumDate = () => {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  preferredDateInput.min = today.toISOString().split("T")[0];
};

const loadCarOptions = async () => {
  const selectedCarId = new URLSearchParams(window.location.search).get("car");
  carSelect.disabled = true;
  carSelect.innerHTML = '<option value="">Loading available cars...</option>';

  try {
    const cars = await getCars(new URLSearchParams({ limit: "20", offset: "0" }));
    carSelect.innerHTML = '<option value="">Choose a car</option>';

    cars.forEach((car) => {
      const option = document.createElement("option");
      option.value = car.id;
      option.textContent = `${car.brand} ${car.model}`;
      carSelect.append(option);
    });

    if (selectedCarId && cars.some((car) => String(car.id) === selectedCarId)) {
      carSelect.value = selectedCarId;
    }
  } catch (error) {
    carSelect.innerHTML = '<option value="">Cars could not be loaded</option>';
    errorPanel.textContent = "We could not load the available cars. Please try again.";
    errorPanel.classList.remove("d-none");
  } finally {
    carSelect.disabled = false;
  }
};

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  successPanel.classList.add("d-none");
  errorPanel.classList.add("d-none");
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  const formData = new FormData(form);
  const userMessage = String(formData.get("message") || "").trim();
  const preferredTime = preferredTimeInput.value;
  const message = userMessage
    ? `Preferred time: ${preferredTime}. ${userMessage}`
    : `Preferred time: ${preferredTime}.`;

  try {
    const response = await createTestDrive({
      car_id: Number(carSelect.value),
      full_name: String(formData.get("full_name")),
      email: String(formData.get("email")),
      phone: String(formData.get("phone")),
      preferred_date: String(formData.get("preferred_date")),
      message,
    });

    successPanel.textContent = `Request #${response.request_id} was sent successfully. We will contact you shortly.`;
    successPanel.classList.remove("d-none");
    form.reset();
    setMinimumDate();
  } catch (error) {
    errorPanel.textContent = error.message;
    errorPanel.classList.remove("d-none");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Send request";
  }
});

setMinimumDate();
loadCarOptions();
