export const API_BASE_URL = "https://drivora-backend.vercel.app/api";

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  const responseData = await response.json().catch(() => null);

  if (!response.ok) {
    const detail = Array.isArray(responseData?.detail)
      ? responseData.detail.map((error) => error.msg).join(" ")
      : responseData?.detail;

    throw new Error(detail || "The request could not be completed.");
  }

  return responseData;
};

export const getCars = (parameters = new URLSearchParams()) => {
  const queryString = parameters.toString();
  return request(`/cars${queryString ? `?${queryString}` : ""}`);
};

export const getFeaturedCars = (limit = 3) => {
  return request(`/cars/featured?limit=${limit}`);
};

export const createTestDrive = (testDriveRequest) => {
  return request("/test-drives", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(testDriveRequest),
  });
};
