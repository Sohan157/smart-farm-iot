const API_URL = "http://localhost:1880/sensors";

export async function getSensorData() {
  const response = await fetch(API_URL);
  return await response.json();
}