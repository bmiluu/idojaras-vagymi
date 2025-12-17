export default function MainWeather({ data }: any) {
  const today = data.forecast.forecastday[0];

  const avg =
    (today.day.mintemp_c + today.day.maxtemp_c) / 2;

  return (
    <section className="bg-[#1f2937] rounded-2xl p-8 flex justify-between items-center">
      <div>
        <h1 className="text-4xl font-semibold">
          {data.location.name}
        </h1>
        <p className="opacity-70">
          {data.current.condition.text}
        </p>

        <p className="text-6xl font-bold mt-6">
          {data.current.temp_c}°
        </p>

        {avg < 7 && (
          <p className="text-red-400 mt-2">
            ⚠️ Ajánlott a téli gumi
          </p>
        )}

        {data.current.uv >= 7 && (
          <p className="text-yellow-400">
            ☀️ Magas UV érték
          </p>
        )}
      </div>

      <div className="text-8xl">
        ☀️
      </div>
    </section>
  );
}
