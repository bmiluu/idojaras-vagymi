import { WeatherIcon } from './WeatherIcon';

interface ForecastDay {
  date: string;
  day: {
    maxtemp_c: number;
    mintemp_c: number;
    avgtemp_c: number;
    condition: {
      text: string;
    };
  };
}

interface WeekForecastProps {
  days: ForecastDay[];
}

const WeekForecast = ({ days }: WeekForecastProps) => {
  const getDayName = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    
    if (date.toDateString() === today.toDateString()) {
      return 'Ma';
    }
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (date.toDateString() === tomorrow.toDateString()) {
      return 'Holnap';
    }
    
    const dayNames = ['Vas', 'Hé', 'Ke', 'Sze', 'Csü', 'Pé', 'Szo'];
    return dayNames[date.getDay()];
  };

  const formatValue = (value: any) => {
    return value !== null && value !== undefined ? Math.round(value) : 'N/A';
  };

  // Calculate temperature trend
  const temps = days.map(d => d.day.avgtemp_c);
  const maxTemp = Math.max(...temps);
  const minTemp = Math.min(...temps);
  const tempRange = maxTemp - minTemp;

  return (
    <div className="w-80 bg-[#1e293b] rounded-2xl p-8 border border-slate-700 flex flex-col">
      <h2 className="text-gray-400 text-sm uppercase tracking-wider mb-6">7 napos előrejelzés</h2>
      
      {/* Trend Visualization */}
      <div className="mb-6 bg-slate-800/50 rounded-xl p-4">
        <div className="text-gray-400 text-xs mb-3">Hőmérséklet trend</div>
        <div className="flex items-end justify-between h-24 gap-1">
          {days.map((day, index) => {
            const temp = day.day.avgtemp_c;
            const heightPercent = tempRange > 0 ? ((temp - minTemp) / tempRange) * 100 : 50;
            
            return (
              <div key={index} className="flex-1 flex flex-col items-center gap-1">
                <div className="text-xs text-gray-400">{formatValue(temp)}°</div>
                <div 
                  className="w-full bg-gradient-to-t from-blue-500 to-red-500 rounded-t transition-all"
                  style={{ height: `${Math.max(heightPercent, 10)}%` }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Daily Forecast List */}
      <div className="space-y-4 flex-1 overflow-y-auto">
        {days.map((day, index) => (
          <div key={index} className="flex items-center justify-between py-3 border-b border-slate-700 last:border-0">
            <div className="text-gray-300 w-16 font-medium">{getDayName(day.date)}</div>
            <div className="flex items-center justify-center flex-1 gap-3">
              <WeatherIcon condition={day.day.condition.text} size={32} />
              <span className="text-gray-300 text-sm truncate max-w-[100px]">
                {day.day.condition.text || 'N/A'}
              </span>
            </div>
            <div className="text-white font-semibold text-right whitespace-nowrap">
              <span className="text-red-400">{formatValue(day.day.maxtemp_c)}°</span>
              <span className="text-gray-500 mx-1">/</span>
              <span className="text-blue-400">{formatValue(day.day.mintemp_c)}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeekForecast;
