"use client";

import { useState } from "react";
import { Sun } from "lucide-react";
import { getWeather } from "@/lib/weatherService";
import MainWeather from "@/components/MainWeather";
import WeekForecast from "@/components/WeekForecast";

export default function Home() {
  const [city, setCity] = useState("Budapest");
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadWeather = async () => {
    if (!city.trim()) {
      setError("Kérem adjon meg egy települést!");
      return;
    }

    try {
      setError("");
      setLoading(true);
      const data = await getWeather(city);
      setWeather(data);
    } catch {
      setError("Település nem található. Kérem próbálja újra!");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      loadWeather();
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="w-full max-w-7xl bg-gradient-to-br from-[#0f172a] to-[#020617] rounded-3xl p-6 flex flex-col lg:flex-row gap-6 shadow-2xl border border-slate-800">
        <div className="flex-1 flex flex-col gap-6">
          <div className="flex gap-3">
            <input
              className="flex-1 bg-[#1f2937] text-white rounded-xl px-4 py-3 outline-none border border-slate-700 focus:border-blue-500 transition-colors placeholder-gray-500"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Település keresése (pl. Budapest)"
            />
            <button
              onClick={loadWeather}
              disabled={loading}
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold rounded-xl px-6 py-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Betöltés...' : 'Lekérdezés'}
            </button>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          {weather && <MainWeather data={weather} />}
          
          {!weather && !error && !loading && (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center text-gray-400">
                <Sun size={64} className="mx-auto mb-4 text-yellow-400/50" />
                <p className="text-xl mb-2">Időjárás Előrejelző</p>
                <p className="text-sm text-gray-500">Adjon meg egy települést az időjárás lekérdezéséhez</p>
              </div>
            </div>
          )}
        </div>

        {weather && <WeekForecast days={weather.forecast.forecastday} />}
      </div>
    </main>
  );
}