const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY || 'YOUR_API_KEY_HERE';

export const getWeather = async (city: string) => {
  const response = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=7&aqi=no&lang=hu`
  );
  
  if (!response.ok) {
    throw new Error('Település nem található');
  }
  
  const data = await response.json();
  return data;
};
