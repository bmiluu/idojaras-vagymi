export async function getWeather(city: string) {
  const res = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&q=${city}&days=7&lang=hu`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Nem sikerült lekérni az adatokat");
  }

  return res.json();
}
