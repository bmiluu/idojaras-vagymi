"use client";

import { useState } from "react";
import { getWeather } from "@/lib/weatherService";
import MainWeather from "@/components/MainWeather";
import WeekForecast from "@/components/WeekForecast";

export default function Home() {
  const [city, setCity] = useState("Budapest");
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState("");

  const loadWeather = async () => {
    try {
      setError("");
      const data = await getWeather(city);
      setWeather(data);
    } catch {
      setError("N/A");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-7xl bg-gradient-to-br from-[#0f172a] to-[#020617] rounded-3xl p-6 flex gap-6 shadow-2xl">


        <div className="flex-1 flex flex-col gap-6">
          <input
            className="bg-[#1f2937] rounded-xl px-4 py-2 outline-none"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Település keresése"
          />
          <button
            onClick={loadWeather}
            className="bg-yellow-400 text-black rounded-xl px-4 py-2 w-fit"
          >
            Lekérdezés
          </button>

          {error && <p>{error}</p>}

          {weather && <MainWeather data={weather} />}
        </div>

        {weather && (
          <WeekForecast days={weather.forecast.forecastday} />
        )}
      </div>
    </main>
  );
}
