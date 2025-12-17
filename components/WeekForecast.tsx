export default function WeekForecast({ days }: any) {
  return (
    <aside className="w-72 bg-[#1f2937] rounded-2xl p-6">
      <h2 className="opacity-70 mb-4">
        7 napos előrejelzés
      </h2>

      <div className="flex flex-col gap-4">
        {days.map((d: any) => (
          <div
            key={d.date}
            className="flex justify-between border-b border-white/10 pb-2"
          >
            <span>
              {new Date(d.date).toLocaleDateString("hu-HU", {
                weekday: "short",
              })}
            </span>
            <span>{d.day.condition.text}</span>
            <span>
              {d.day.maxtemp_c}/{d.day.mintemp_c}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}
