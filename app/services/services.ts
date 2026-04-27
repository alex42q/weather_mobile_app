import axios from "axios";

const BASE_URL = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
});

const apiKey = process.env.EXPO_PUBLIC_OPEN_WEATHER_API_KEY;

export const showCurrentWeather = async (
  lat: number,
  lon: number,
  units: "metric" | "imperial" | "standard"
) => {
  const response = await BASE_URL.get(
    `/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${apiKey}`
  );

  return response.data;
};

export const showThreeDaysForecast = async (
  lat: number,
  lon: number,
  units: "metric" | "imperial" | "standard"
) => {
  const response = await BASE_URL.get(
    `/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${apiKey}`
  );

  return response.data;
};
